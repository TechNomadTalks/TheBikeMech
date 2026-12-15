import { NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import nodemailer from "nodemailer";
import { ZodError } from "zod";
import { contactSchema } from "@/lib/validations/contact";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_WINDOW_SECONDS = RATE_WINDOW_MS / 1000;
const RATE_LIMIT_MAX_ENTRIES = 5000;
const MAX_REQUEST_BODY_BYTES = 24 * 1024;
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_SCRIPT = `
  local count = redis.call("INCR", KEYS[1])
  if count == 1 then
    redis.call("EXPIRE", KEYS[1], ARGV[1])
  end
  return {count, redis.call("TTL", KEYS[1])}
`;

class RequestBodyTooLargeError extends Error {}

async function readJsonBody(request: Request): Promise<unknown> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_REQUEST_BODY_BYTES) {
    throw new RequestBodyTooLargeError();
  }

  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Request body is missing");

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BODY_BYTES) {
        await reader.cancel();
        throw new RequestBodyTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

function checkLocalRateLimit(ip: string): number | null {
  const now = Date.now();
  for (const [key, record] of rateLimitMap) {
    if (now > record.resetTime) rateLimitMap.delete(key);
  }

  const record = rateLimitMap.get(ip);
  if (!record) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW_MS });
  } else if (record.count >= RATE_LIMIT) {
    return Math.max(1, Math.ceil((record.resetTime - now) / 1000));
  } else {
    record.count++;
  }

  if (rateLimitMap.size > RATE_LIMIT_MAX_ENTRIES) {
    const oldestKey = rateLimitMap.keys().next().value;
    if (oldestKey) rateLimitMap.delete(oldestKey);
  }
  return null;
}

async function checkSharedRateLimit(ip: string, url: string, token: string): Promise<number | null> {
  const endpoint = new URL(url);
  if (endpoint.protocol !== "https:") {
    throw new Error("Shared rate-limit endpoint must use HTTPS");
  }

  const key = `contact:${createHmac("sha256", token).update(ip).digest("hex")}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["EVAL", RATE_LIMIT_SCRIPT, 1, key, RATE_WINDOW_SECONDS]),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error("Shared rate-limit service returned an error");

  const payload: unknown = await response.json();
  if (typeof payload !== "object" || payload === null || !("result" in payload)) {
    throw new Error("Shared rate-limit service returned an invalid response");
  }

  const result = payload.result;
  if (!Array.isArray(result) || typeof result[0] !== "number" || typeof result[1] !== "number") {
    throw new Error("Shared rate-limit service returned an invalid result");
  }

  return result[0] > RATE_LIMIT ? Math.max(1, result[1]) : null;
}

async function checkRateLimit(ip: string): Promise<number | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url || token) {
    if (!url || !token) throw new Error("Shared rate-limit configuration is incomplete");
    return checkSharedRateLimit(ip, url, token);
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Shared rate-limit service is not configured");
  }
  return checkLocalRateLimit(ip);
}

function getClientIP(request: Request): string {
  const realIP = request.headers.get("x-real-ip")?.trim();
  if (realIP && isIP(realIP)) return realIP;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const clientIP = forwarded.split(",")[0].trim();
    if (isIP(clientIP)) return clientIP;
  }
  return "unknown";
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  let source = origin;
  if (!source && referer) {
    try {
      source = new URL(referer).origin;
    } catch {
      return false;
    }
  }

  if (!source) return false;

  const allowed = new Set([
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://thebikemech.co.za",
    "https://www.thebikemech.co.za",
  ]);
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try {
      allowed.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).origin);
    } catch {
      // Ignore a malformed optional deployment value.
    }
  }
  return allowed.has(source);
}

const emailStyles = `
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #27272a; background: #f4f4f5; margin: 0; }
    .container { max-width: 600px; margin: 24px auto; background: #ffffff; border: 1px solid #e4e4e7; }
    .header { padding: 24px 30px; border-bottom: 3px solid #16a34a; }
    .header h1 { color: #166534; margin: 12px 0 0; font-size: 24px; }
    .content { padding: 30px; }
    .detail { margin-bottom: 16px; }
    .label { color: #52525b; font-weight: 700; font-size: 12px; text-transform: uppercase; }
    .value { color: #18181b; font-size: 15px; white-space: pre-wrap; }
    .footer { background: #fafafa; padding: 20px 30px; border-top: 1px solid #e4e4e7; color: #71717a; font-size: 13px; }
  </style>
`;

const ownerEmailTemplate = (name: string, email: string, phone: string, service: string, date: string, message: string) => `
<!DOCTYPE html>
<html>
<head>${emailStyles}</head>
<body>
  <div class="container">
    <div class="header"><h1>New booking request</h1></div>
    <div class="content">
      <div class="detail"><div class="label">Customer name</div><div class="value">${escapeHtml(name)}</div></div>
      <div class="detail"><div class="label">Email</div><div class="value">${escapeHtml(email)}</div></div>
      <div class="detail"><div class="label">Phone</div><div class="value">${escapeHtml(phone)}</div></div>
      <div class="detail"><div class="label">Service</div><div class="value">${escapeHtml(service)}</div></div>
      <div class="detail"><div class="label">Preferred date</div><div class="value">${escapeHtml(date || "To be confirmed")}</div></div>
      <div class="detail"><div class="label">Message</div><div class="value">${escapeHtml(message)}</div></div>
    </div>
    <div class="footer">The Bike Mech<br>67A Old St Faiths Road, Umtentweni, KwaZulu-Natal</div>
  </div>
</body>
</html>`;

const customerEmailTemplate = (name: string, service: string, date: string) => `
<!DOCTYPE html>
<html>
<head>${emailStyles}</head>
<body>
  <div class="container">
    <div class="header"><h1>The Bike Mech booking request received</h1></div>
    <div class="content">
      <p>Hi ${escapeHtml(name)},</p>
      <p>Thanks for sending your booking request.</p>
      <div class="detail"><div class="label">Service</div><div class="value">${escapeHtml(service)}</div></div>
      <div class="detail"><div class="label">Preferred date</div><div class="value">${escapeHtml(date || "To be confirmed")}</div></div>
      <p>Clive will confirm availability and the next step within 24 hours.</p>
      <p>For urgent work, call or WhatsApp 062 323 5295.</p>
    </div>
    <div class="footer">The Bike Mech, Umtentweni, KwaZulu-Natal</div>
  </div>
</body>
</html>`;

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Request origin is not allowed" }, { status: 403 });
  }

  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  const clientIP = getClientIP(request);
  let retryAfter: number | null;
  try {
    retryAfter = await checkRateLimit(clientIP);
  } catch (error) {
    console.error("Contact API rate limiter error:", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json(
      { error: "Contact service is temporarily unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
  if (retryAfter !== null) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    const message = error instanceof RequestBodyTooLargeError
      ? "Request body is too large"
      : "Malformed JSON";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  let data;
  try {
    data = contactSchema.parse(body);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Invalid booking details", issues: error.issues.map((issue) => issue.message) },
        { status: 400 },
      );
    }
    throw error;
  }

  if (data.website) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASSWORD;
  const smtpFrom = process.env.SMTP_FROM;
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPassword || !smtpFrom) {
    console.error("Contact API: missing SMTP configuration");
    return NextResponse.json(
      { error: "Email service is temporarily unavailable" },
      { status: 503 },
    );
  }

  try {
    const port = Number(smtpPort);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      console.error("Contact API: invalid SMTP configuration");
      return NextResponse.json(
        { error: "Email service is temporarily unavailable" },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure: port === 465,
      auth: { user: smtpUser, pass: smtpPassword },
    });

    const plainOwnerBody = [
      "New booking request",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Preferred date: ${data.date || "To be confirmed"}`,
      `Message: ${data.message}`,
    ].join("\n");

    await transporter.sendMail({
      from: smtpFrom,
      to: smtpFrom,
      replyTo: data.email,
      subject: `New ${data.service} request`,
      text: plainOwnerBody,
      html: ownerEmailTemplate(data.name, data.email, data.phone, data.service, data.date, data.message),
    });

    await transporter.sendMail({
      from: smtpFrom,
      to: data.email,
      subject: "Booking request received - The Bike Mech",
      text: [
        `Hi ${data.name},`,
        "Thanks for sending your booking request.",
        `Service: ${data.service}`,
        `Preferred date: ${data.date || "To be confirmed"}`,
        "Clive will confirm availability and the next step within 24 hours.",
        "For urgent work, call or WhatsApp 062 323 5295.",
      ].join("\n"),
      html: customerEmailTemplate(data.name, data.service, data.date),
    });

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Contact API email error:", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 503 },
    );
  }
}
