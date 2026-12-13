/**
 * Local smoke checks that do not require live Supabase credentials.
 */
import assert from "node:assert/strict";
import { z } from "zod";

const contactEnquirySchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(5000),
  company_website: z.string().max(0).optional(),
});

const ok = contactEnquirySchema.safeParse({
  full_name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Partnership",
  message: "Interested in joining the network.",
});
assert.equal(ok.success, true);

const bad = contactEnquirySchema.safeParse({
  full_name: "A",
  email: "not-an-email",
  subject: "x",
  message: "short",
});
assert.equal(bad.success, false);

console.log("smoke-check: zod validation ok");
