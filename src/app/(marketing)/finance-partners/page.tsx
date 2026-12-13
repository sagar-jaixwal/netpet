import type { Metadata } from "next";

import { FinancePartnerForm } from "@/components/forms/finance-partner-form";

export const metadata: Metadata = {
  title: "Finance partners",
  description:
    "Apply to join the NETPET finance partner network as a broker, lender, or aggregator.",
};

export default function FinancePartnersPage() {
  return (
    <section className="bg-[var(--brand-wash)] pt-28 pb-20">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            Partners
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--brand-ink)] md:text-5xl">
            Join the NETPET partner network
          </h1>
          <p className="mt-4 max-w-md text-[var(--brand-muted)]">
            Brokers, lenders, and aggregators use NETPET to receive qualified
            demand and collaborate with our operations team.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-[var(--brand-muted)]">
            <li>Structured partner intake with spam protection</li>
            <li>Clear review and onboarding workflow</li>
            <li>Designed for multi-country expansion</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[var(--brand-line)] bg-white p-6 shadow-sm md:p-8">
          <FinancePartnerForm />
        </div>
      </div>
    </section>
  );
}
