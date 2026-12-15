import Link from "next/link";
import {
  FileText,
  Handshake,
  LayoutDashboard,
  LogOut,
  Mail,
  Users,
} from "lucide-react";

import { logoutAction } from "@/app/actions/auth";
import { BrandLogo } from "@/components/marketing/brand-logo";
import { Button } from "@/components/ui/button";
import type { AuthContext } from "@/lib/auth";

const nav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/partners", label: "Partners", icon: Handshake },
  { href: "/admin/enquiries", label: "Enquiries", icon: Mail },
  { href: "/admin/content", label: "Content", icon: FileText },
];

export function AdminShell({
  children,
  auth,
}: {
  children: React.ReactNode;
  auth: AuthContext;
}) {
  return (
    <div className="min-h-screen bg-[var(--brand-wash)]">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl md:grid-cols-[240px_1fr]">
        <aside className="border-r border-[var(--brand-line)] bg-white px-4 py-6">
          <div className="px-2">
            <BrandLogo href="/admin" size="sm" />
            <p className="mt-1 text-xs font-medium text-[var(--brand-muted)]">
              Admin
            </p>
          </div>
          <p className="mt-2 px-2 text-xs text-[var(--brand-muted)]">
            {auth.email}
            {auth.roleName ? ` · ${auth.roleName}` : ""}
          </p>
          <nav className="mt-8 space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-[var(--brand-muted)] transition-colors hover:bg-[var(--brand-wash)] hover:text-[var(--brand-ink)]"
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <form action={logoutAction} className="mt-8 px-2">
            <Button type="submit" variant="outline" size="sm" className="w-full">
              <LogOut className="size-4" />
              Sign out
            </Button>
          </form>
        </aside>
        <div className="px-4 py-6 md:px-8">{children}</div>
      </div>
    </div>
  );
}
