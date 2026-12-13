import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { sendNotificationEmail } from "@/lib/email/resend";
import { logActivity } from "@/services/activity";
import type { ContactEnquiryInput } from "@/lib/validations/contact";
import type { ContactEnquiry, PaginatedResult } from "@/types/database";

export async function submitContactEnquiry(input: {
  data: ContactEnquiryInput;
  ipHash: string;
  userAgent: string | null;
}) {
  const admin = createAdminClient();
  const { company_website: _honeypot, ...payload } = input.data;

  const { data, error } = await admin
    .from("contact_enquiries")
    .insert({
      full_name: payload.full_name,
      email: payload.email,
      phone: payload.phone?.trim() ? payload.phone : null,
      subject: payload.subject,
      message: payload.message,
      ip_hash: input.ipHash,
      user_agent: input.userAgent,
      source: "website",
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await logActivity({
    action: "contact_enquiry.created",
    entityType: "contact_enquiries",
    entityId: data.id,
    ipHash: input.ipHash,
    metadata: { email: payload.email },
  });

  await sendNotificationEmail({
    subject: `New contact enquiry: ${payload.subject}`,
    replyTo: payload.email,
    html: `
      <h2>New contact enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(payload.full_name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(payload.phone ?? "—")}</p>
      <p><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
      <p>${escapeHtml(payload.message)}</p>
    `,
  });

  return data as ContactEnquiry;
}

export async function listContactEnquiries(options: {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
}): Promise<PaginatedResult<ContactEnquiry>> {
  const admin = createAdminClient();
  const from = (options.page - 1) * options.pageSize;
  const to = from + options.pageSize - 1;

  let query = admin
    .from("contact_enquiries")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (options.status) {
    query = query.eq("status", options.status);
  }

  if (options.search) {
    const term = `%${options.search}%`;
    query = query.or(
      `full_name.ilike.${term},email.ilike.${term},subject.ilike.${term}`,
    );
  }

  const { data, error, count } = await query;
  if (error) {
    throw new Error(error.message);
  }

  const total = count ?? 0;
  return {
    data: (data ?? []) as ContactEnquiry[],
    page: options.page,
    pageSize: options.pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / options.pageSize)),
  };
}

export async function updateContactEnquiryStatus(
  id: string,
  status: string,
  actorId: string,
) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("contact_enquiries")
    .update({ status })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await logActivity({
    actorId,
    action: "contact_enquiry.status_updated",
    entityType: "contact_enquiries",
    entityId: id,
    metadata: { status },
  });

  return data as ContactEnquiry;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
