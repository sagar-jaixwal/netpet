import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { logActivity } from "@/services/activity";
import type { WebsiteContent } from "@/types/database";

export async function getPublishedContent(slug: string) {
  try {
    const { hasSupabasePublicConfig } = await import("@/lib/supabase/config");
    if (!hasSupabasePublicConfig()) {
      return null;
    }

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("website_content")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error) {
      console.error("[content]", error.message);
      return null;
    }

    return data as WebsiteContent | null;
  } catch (error) {
    console.error("[content]", error);
    return null;
  }
}

export async function listWebsiteContent() {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("website_content")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as WebsiteContent[];
}

export async function updateWebsiteContent(input: {
  id: string;
  payload: {
    title?: string;
    content?: Record<string, unknown>;
    status?: string;
  };
  actorId: string;
}) {
  const admin = createAdminClient();
  const updates: Record<string, unknown> = {
    ...input.payload,
    updated_by: input.actorId,
  };

  if (input.payload.status === "published") {
    updates.published_at = new Date().toISOString();
  }

  const { data, error } = await admin
    .from("website_content")
    .update(updates)
    .eq("id", input.id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await logActivity({
    actorId: input.actorId,
    action: "website_content.updated",
    entityType: "website_content",
    entityId: input.id,
  });

  return data as WebsiteContent;
}
