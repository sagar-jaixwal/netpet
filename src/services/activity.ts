import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

export async function logActivity(input: {
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  ipHash?: string | null;
  metadata?: Record<string, unknown>;
}) {
  const admin = createAdminClient();

  const { error } = await admin.from("activity_logs").insert({
    actor_id: input.actorId ?? null,
    action: input.action,
    entity_type: input.entityType,
    entity_id: input.entityId ?? null,
    ip_hash: input.ipHash ?? null,
    metadata: input.metadata ?? {},
  });

  if (error) {
    console.error("[activity]", error.message);
  }
}
