import type { Metadata } from "next";

import { FinancePartnerForm } from "@/components/forms/finance-partner-form";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Apply to partner with COPLOK for tailored lead generation, multi-channel marketing, and qualified prospect delivery.",
};

const benefits = [
  "Lead strategies tailored to your ideal customer profile",
  "Multi-channel marketing and dedicated calling support",
  "Smart qualification before prospects reach your team",
  "Conversion-focused collaboration for consistent growth",
];

export default function FinancePartnersPage() {
  return (
    <div className="bg-[var(--brand-wash)]">
      <section className="border-b border-[var(--brand-line)] bg-[var(--brand-navy)] pt-28 pb-16 text-white">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-gold)]">
            Your Growth, Our Connection.
          </p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Partner with COPLOK
          </h1>
          <p className="mt-4 max-w-2xl text-white/75">
            Join businesses that use COPLOK for tailored lead generation,
            multi-channel campaigns, dedicated calling, and qualified prospects
            with real conversion potential.
          </p>
        </div>
      </section>

      <section className="py-16 pb-20">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--brand-navy)]">
              What to expect
            </h2>
            <p className="mt-3 max-w-md text-[var(--brand-muted)]">
              Applications are reviewed by our team. We prioritize fit,
              capacity, and clarity — not volume claims or guaranteed outcomes.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-[var(--brand-muted)]">
              {benefits.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--brand-teal)]"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--brand-line)] bg-white p-6 shadow-sm md:p-8">
            <FinancePartnerForm />
          </div>
        </div>
      </section>
    </div>
  );
}
