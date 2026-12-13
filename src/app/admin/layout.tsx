import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { AdminShell } from "@/components/admin/admin-shell";
import { getAuthContext, isStaffRole } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Touch cookies so this layout is always request-time (never a static redirect shell).
  await cookies();
  const auth = await getAuthContext();

  if (!auth) {
    redirect("/login");
  }

  if (!isStaffRole(auth.roleName)) {
    redirect("/login?error=forbidden");
  }

  return <AdminShell auth={auth}>{children}</AdminShell>;
}
