import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name must be 100 characters or fewer"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(254, "Email must be 254 characters or fewer"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .max(30, "Phone number must be 30 characters or fewer"),
  service: z
    .string()
    .trim()
    .min(1, "Service is required")
    .max(100, "Service must be 100 characters or fewer"),
  date: z
    .string()
    .trim()
    .max(20, "Date is invalid")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(5000, "Message must be 5,000 characters or fewer"),
  website: z.string().max(0).optional().default(""),
});

export type ContactFormData = z.infer<typeof contactSchema>;
