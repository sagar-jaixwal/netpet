import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "NETPET connects customers with trusted finance partners through a focused partner network.",
};

export default function AboutPage() {
  return (
    <section className="bg-[var(--brand-wash)] pt-28 pb-24">
      <div className="mx-auto w-full max-w-3xl px-6">
        <p className="text-sm uppercase tracking-[0.16em] text-[var(--brand-accent)]">
          About
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--brand-ink)] md:text-5xl">
          A partner network built for modern finance distribution
        </h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-[var(--brand-muted)]">
          <p>
            NETPET connects customer demand with the right brokers and lenders.
            We help distribution teams capture enquiries, qualify opportunities,
            and place them with partners who can deliver.
          </p>
          <p>
            From first contact through partner onboarding, NETPET keeps the
            process clear, accountable, and ready to scale across markets.
          </p>
        </div>
      </div>
    </section>
  );
}
