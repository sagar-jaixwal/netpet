import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { sendNotificationEmail } from "@/lib/email/resend";
import { logActivity } from "@/services/activity";
import type { FinancePartnerEnquiryInput } from "@/lib/validations/finance-partner";
import type {
  BrokerPartner,
  FinancePartnerEnquiry,
  PaginatedResult,
} from "@/types/database";

export async function submitFinancePartnerEnquiry(input: {
  data: FinancePartnerEnquiryInput;
  ipHash: string;
  userAgent: string | null;
}) {
  const admin = createAdminClient();
  const { company_website: _honeypot, ...payload } = input.data;

  const { data, error } = await admin
    .from("finance_partner_enquiries")
    .insert({
      company_name: payload.company_name,
      contact_name: payload.contact_name,
      email: payload.email,
      phone: payload.phone,
      website: payload.website?.trim() ? payload.website : null,
      partnership_type: payload.partnership_type,
      annual_volume: payload.annual_volume?.trim()
        ? payload.annual_volume
        : null,
      countries: payload.countries,
      message: payload.message?.trim() ? payload.message : null,
      ip_hash: input.ipHash,
      user_agent: input.userAgent,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await logActivity({
    action: "finance_partner_enquiry.created",
    entityType: "finance_partner_enquiries",
    entityId: data.id,
    ipHash: input.ipHash,
    metadata: { company_name: payload.company_name },
  });

  await sendNotificationEmail({
    subject: `New finance partner enquiry: ${payload.company_name}`,
    replyTo: payload.email,
    html: `
      <h2>Finance partner enquiry</h2>
      <p><strong>Company:</strong> ${escapeHtml(payload.company_name)}</p>
      <p><strong>Contact:</strong> ${escapeHtml(payload.contact_name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>
      <p><strong>Type:</strong> ${escapeHtml(payload.partnership_type)}</p>
      <p><strong>Countries:</strong> ${escapeHtml(payload.countries.join(", "))}</p>
      <p>${escapeHtml(payload.message ?? "")}</p>
    `,
  });

  return data as FinancePartnerEnquiry;
}

export async function listFinancePartnerEnquiries(options: {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
}): Promise<PaginatedResult<FinancePartnerEnquiry>> {
  const admin = createAdminClient();
  const from = (options.page - 1) * options.pageSize;
  const to = from + options.pageSize - 1;

  let query = admin
    .from("finance_partner_enquiries")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (options.status) {
    query = query.eq("status", options.status);
  }

  if (options.search) {
    const term = `%${options.search}%`;
    query = query.or(
      `company_name.ilike.${term},contact_name.ilike.${term},email.ilike.${term}`,
    );
  }

  const { data, error, count } = await query;
  if (error) {
    throw new Error(error.message);
  }

  const total = count ?? 0;
  return {
    data: (data ?? []) as FinancePartnerEnquiry[],
    page: options.page,
    pageSize: options.pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / options.pageSize)),
  };
}

export async function updateFinancePartnerEnquiryStatus(input: {
  id: string;
  status: string;
  actorId: string;
}) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("finance_partner_enquiries")
    .update({
      status: input.status,
      reviewed_by: input.actorId,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", input.id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await logActivity({
    actorId: input.actorId,
    action: "finance_partner_enquiry.status_updated",
    entityType: "finance_partner_enquiries",
    entityId: input.id,
    metadata: { status: input.status },
  });

  return data as FinancePartnerEnquiry;
}

export async function listBrokerPartners(options: {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
}): Promise<PaginatedResult<BrokerPartner>> {
  const admin = createAdminClient();
  const from = (options.page - 1) * options.pageSize;
  const to = from + options.pageSize - 1;

  let query = admin
    .from("broker_partners")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (options.status) {
    query = query.eq("status", options.status);
  }

  if (options.search) {
    const term = `%${options.search}%`;
    query = query.or(
      `company_name.ilike.${term},contact_name.ilike.${term},email.ilike.${term}`,
    );
  }

  const { data, error, count } = await query;
  if (error) {
    throw new Error(error.message);
  }

  const total = count ?? 0;
  return {
    data: (data ?? []) as BrokerPartner[],
    page: options.page,
    pageSize: options.pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / options.pageSize)),
  };
}

export async function createBrokerPartner(input: {
  payload: {
    company_name: string;
    contact_name: string;
    email: string;
    phone?: string;
    website?: string;
    license_number?: string;
    countries?: string[];
    notes?: string;
    enquiry_id?: string;
  };
  actorId: string;
}) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("broker_partners")
    .insert({
      ...input.payload,
      phone: input.payload.phone ?? null,
      website: input.payload.website ?? null,
      license_number: input.payload.license_number ?? null,
      countries: input.payload.countries ?? [],
      notes: input.payload.notes ?? null,
      enquiry_id: input.payload.enquiry_id ?? null,
      created_by: input.actorId,
      status: "pending",
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await logActivity({
    actorId: input.actorId,
    action: "broker_partner.created",
    entityType: "broker_partners",
    entityId: data.id,
  });

  return data as BrokerPartner;
}

export async function updateBrokerPartner(input: {
  id: string;
  payload: Record<string, unknown>;
  actorId: string;
}) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("broker_partners")
    .update(input.payload)
    .eq("id", input.id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await logActivity({
    actorId: input.actorId,
    action: "broker_partner.updated",
    entityType: "broker_partners",
    entityId: input.id,
    metadata: input.payload,
  });

  return data as BrokerPartner;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
