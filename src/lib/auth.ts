import "server-only";

import { createClient } from "@/lib/supabase/server";
import type { Profile, StaffRoleName } from "@/types/database";
import { STAFF_ROLES } from "@/types/database";

export type AuthContext = {
  userId: string;
  email: string;
  profile: Profile;
  roleName: StaffRoleName | null;
  permissions: string[];
};

export async function getSessionUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}

export async function getAuthContext(): Promise<AuthContext | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return null;
    }

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("*, roles:role_id(id, name, permissions)")
      .eq("id", user.id)
      .maybeSingle();

    if (error || !profile || !profile.is_active) {
      return null;
    }

    const role = profile.roles as Profile["roles"];
    const roleName = (role?.name as StaffRoleName | undefined) ?? null;
    const permissions = Array.isArray(role?.permissions)
      ? (role.permissions as string[])
      : [];

    return {
      userId: user.id,
      email: user.email ?? profile.email,
      profile: profile as Profile,
      roleName,
      permissions,
    };
  } catch {
    return null;
  }
}

export async function requireStaff(permission?: string): Promise<AuthContext> {
  const ctx = await getAuthContext();

  if (!ctx) {
    throw new Error("UNAUTHORIZED");
  }

  if (!ctx.roleName || !STAFF_ROLES.includes(ctx.roleName)) {
    throw new Error("FORBIDDEN");
  }

  if (permission && !ctx.permissions.includes(permission) && ctx.roleName !== "admin") {
    throw new Error("FORBIDDEN");
  }

  return ctx;
}

export function isStaffRole(roleName: string | null | undefined): boolean {
  return !!roleName && STAFF_ROLES.includes(roleName as StaffRoleName);
}
