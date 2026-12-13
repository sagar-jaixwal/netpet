import { z } from "zod";

export const financePartnerEnquirySchema = z.object({
  company_name: z.string().trim().min(2).max(200),
  contact_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(40),
  website: z
    .union([z.literal(""), z.string().trim().url("Enter a valid website URL")])
    .optional(),
  partnership_type: z.enum(["lender", "broker", "aggregator", "other"]),
  annual_volume: z.string().trim().max(80).optional(),
  countries: z
    .array(z.string().trim().min(2).max(80))
    .min(1, "Select at least one country")
    .max(20),
  message: z.string().trim().max(3000).optional(),
  /** Honeypot — must remain empty */
  company_website: z.string().max(0).optional(),
});

export type FinancePartnerEnquiryInput = z.infer<
  typeof financePartnerEnquirySchema
>;
