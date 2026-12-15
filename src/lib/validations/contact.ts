import { z } from "zod";

export const contactServiceOptions = [
  "Service Booking",
  "Bike Purchase Inquiry",
  "Event Registration",
  "General Inquiry",
  "Bike Sales",
  "Basic Tune-Up",
  "Full Service",
  "Brake Adjustment",
  "Gear Tuning",
  "Chain Replacement",
  "Tube/Tyre Repair",
  "Cable Replacement",
  "Bottom Bracket Service",
  "Emergency Repair",
  "Other",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name must be 100 characters or fewer")
    .regex(/^[^\r\n]*$/, "Name cannot contain line breaks"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(254, "Email must be 254 characters or fewer")
    .regex(/^[^\r\n]*$/, "Email cannot contain line breaks"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .max(30, "Phone number must be 30 characters or fewer"),
  service: z
    .string()
    .trim()
    .min(1, "Service is required")
    .max(100, "Service must be 100 characters or fewer")
    .regex(/^[^\r\n]*$/, "Service cannot contain line breaks"),
  date: z
    .string()
    .trim()
    .max(10, "Date is invalid")
    .regex(/^(?:|\d{4}-\d{2}-\d{2})$/, "Date is invalid")
    .refine((value) => {
      if (!value) return true;
      const date = new Date(`${value}T00:00:00.000Z`);
      return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
    }, "Date is invalid")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(5000, "Message must be 5,000 characters or fewer"),
  website: z.string().max(0).optional().default(""),
}).strict();

export type ContactFormData = z.infer<typeof contactSchema>;
