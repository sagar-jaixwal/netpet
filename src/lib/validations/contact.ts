import { z } from "zod";

export const contactEnquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(120),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(40).optional(),
  subject: z
    .string()
    .trim()
    .min(3, "Subject is required")
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000),
  /** Honeypot — must remain empty */
  company_website: z.string().max(0).optional(),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
