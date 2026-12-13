import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { logActivity } from "@/services/activity";
import type { CustomerLead, LeadActivity, PaginatedResult } from "@/types/database";

export async function listLeads(options: {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
}): Promise<PaginatedResult<CustomerLead>> {
  const admin = createAdminClient();
  const from = (options.page - 1) * options.pageSize;
  const to = from + options.pageSize - 1;

  let query = admin
    .from("customer_leads")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (options.status) {
    query = query.eq("status", options.status);
  }

  if (options.search) {
    const term = `%${options.search}%`;
    query = query.or(
      `full_name.ilike.${term},email.ilike.${term},phone.ilike.${term}`,
    );
  }

  const { data, error, count } = await query;
  if (error) {
    throw new Error(error.message);
  }

  const total = count ?? 0;
  return {
    data: (data ?? []) as CustomerLead[],
    page: options.page,
    pageSize: options.pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / options.pageSize)),
  };
}

export async function createLead(input: {
  payload: {
    full_name: string;
    email: string;
    phone?: string;
    country?: string;
    product_interest?: string;
    loan_amount_range?: string;
    priority?: string;
    source?: string;
    notes?: string;
  };
  actorId: string;
}) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("customer_leads")
    .insert({
      full_name: input.payload.full_name,
      email: input.payload.email,
      phone: input.payload.phone ?? null,
      country: input.payload.country ?? null,
      product_interest: input.payload.product_interest ?? null,
      loan_amount_range: input.payload.loan_amount_range ?? null,
      priority: input.payload.priority ?? "medium",
      source: input.payload.source ?? "admin",
      notes: input.payload.notes ?? null,
      assigned_to: input.actorId,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await admin.from("lead_activities").insert({
    lead_id: data.id,
    activity_type: "system",
    summary: "Lead created",
    created_by: input.actorId,
  });

  await logActivity({
    actorId: input.actorId,
    action: "customer_lead.created",
    entityType: "customer_leads",
    entityId: data.id,
  });

  return data as CustomerLead;
}

export async function updateLead(input: {
  id: string;
  payload: Record<string, unknown>;
  actorId: string;
}) {
  const admin = createAdminClient();

  const { data: existing } = await admin
    .from("customer_leads")
    .select("status, assigned_partner_id")
    .eq("id", input.id)
    .maybeSingle();

  const { data, error } = await admin
    .from("customer_leads")
    .update(input.payload)
    .eq("id", input.id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (
    existing &&
    input.payload.status &&
    input.payload.status !== existing.status
  ) {
    await admin.from("lead_activities").insert({
      lead_id: input.id,
      activity_type: "status_change",
      summary: `Status changed to ${String(input.payload.status)}`,
      details: {
        from: existing.status,
        to: input.payload.status,
      },
      created_by: input.actorId,
    });
  }

  await logActivity({
    actorId: input.actorId,
    action: "customer_lead.updated",
    entityType: "customer_leads",
    entityId: input.id,
    metadata: input.payload,
  });

  return data as CustomerLead;
}

export async function listLeadActivities(leadId: string) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("lead_activities")
    .select("*")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as LeadActivity[];
}

export async function getDashboardStats() {
  const admin = createAdminClient();

  const [leads, partners, contacts, finance] = await Promise.all([
    admin
      .from("customer_leads")
      .select("id", { count: "exact", head: true })
      .neq("status", "spam"),
    admin
      .from("broker_partners")
      .select("id", { count: "exact", head: true })
      .eq("status", "active"),
    admin
      .from("contact_enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    admin
      .from("finance_partner_enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
  ]);

  return {
    leads: leads.count ?? 0,
    activePartners: partners.count ?? 0,
    newContactEnquiries: contacts.count ?? 0,
    newPartnerEnquiries: finance.count ?? 0,
  };
}
