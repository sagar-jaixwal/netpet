import { z } from "zod";

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
  status: z.string().trim().max(40).optional(),
});

export const updateLeadSchema = z.object({
  status: z
    .enum(["new", "contacted", "qualified", "converted", "lost", "spam"])
    .optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  assigned_partner_id: z.string().uuid().nullable().optional(),
  assigned_to: z.string().uuid().nullable().optional(),
  notes: z.string().trim().max(5000).nullable().optional(),
});

export const createLeadSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional(),
  country: z.string().trim().max(80).optional(),
  product_interest: z.string().trim().max(120).optional(),
  loan_amount_range: z.string().trim().max(80).optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  source: z.string().trim().max(80).default("admin"),
  notes: z.string().trim().max(5000).optional(),
});

export const updatePartnerSchema = z.object({
  status: z
    .enum(["pending", "active", "suspended", "inactive"])
    .optional(),
  notes: z.string().trim().max(5000).nullable().optional(),
  phone: z.string().trim().max(40).nullable().optional(),
  website: z.string().trim().url().nullable().optional(),
  license_number: z.string().trim().max(120).nullable().optional(),
  countries: z.array(z.string().trim().min(2).max(80)).max(20).optional(),
});

export const createPartnerSchema = z.object({
  company_name: z.string().trim().min(2).max(200),
  contact_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional(),
  website: z.string().trim().url().optional(),
  license_number: z.string().trim().max(120).optional(),
  countries: z.array(z.string().trim().min(2).max(80)).default([]),
  notes: z.string().trim().max(5000).optional(),
  enquiry_id: z.string().uuid().optional(),
});

export const updateEnquiryStatusSchema = z.object({
  status: z.enum([
    "new",
    "in_progress",
    "resolved",
    "spam",
    "reviewing",
    "approved",
    "rejected",
  ]),
});

export const updateContentSchema = z.object({
  title: z.string().trim().min(2).max(200).optional(),
  content: z.record(z.string(), z.unknown()).optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
});
