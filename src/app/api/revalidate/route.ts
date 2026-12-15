import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Revalidation is not configured" }, { status: 503 });
  }

  const provided = request.headers.get("x-sanity-webhook-secret");
  if (provided !== secret) {
    return NextResponse.json({ error: "Invalid revalidation secret" }, { status: 401 });
  }

  let body: { _type?: string } = {};
  try {
    body = await request.json();
  } catch {
    // Revalidate known public paths even if Sanity sends an empty payload.
  }

  revalidatePath("/sales");
  revalidatePath("/events");
  revalidatePath("/gallery");
  revalidatePath("/services");

  return NextResponse.json({
    revalidated: true,
    type: body._type || "unknown",
  });
}
