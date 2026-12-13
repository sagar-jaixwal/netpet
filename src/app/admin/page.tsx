import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardStats } from "@/services/leads";

export default async function AdminOverviewPage() {
  let stats = {
    leads: 0,
    activePartners: 0,
    newContactEnquiries: 0,
    newPartnerEnquiries: 0,
  };

  try {
    stats = await getDashboardStats();
  } catch {
    // Supabase may be unconfigured in local first boot.
  }

  const cards = [
    { label: "Customer leads", value: stats.leads, href: "/admin/leads" },
    {
      label: "Active partners",
      value: stats.activePartners,
      href: "/admin/partners",
    },
    {
      label: "New contact enquiries",
      value: stats.newContactEnquiries,
      href: "/admin/enquiries",
    },
    {
      label: "New partner enquiries",
      value: stats.newPartnerEnquiries,
      href: "/admin/enquiries?type=finance",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--brand-ink)]">
          Overview
        </h1>
        <p className="mt-2 text-sm text-[var(--brand-muted)]">
          Secure admin surface for leads, partners, and enquiry operations.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-[var(--brand-muted)]">
                  {card.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-[family-name:var(--font-display)] text-3xl text-[var(--brand-ink)]">
                  {card.value}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
