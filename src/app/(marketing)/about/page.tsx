import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how NETPET connects businesses through technology solutions, strategic partnerships, and customer acquisition services.",
};

const pillars = [
  {
    title: "Technology solutions",
    body: "Practical systems for enquiry intake, partner workflows, and operational clarity.",
  },
  {
    title: "Strategic partnerships",
    body: "Business Networking & Referral Partnerships designed for mutual, accountable growth.",
  },
  {
    title: "Customer acquisition",
    body: "Structured lead handling that helps demand reach the right partner at the right time.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[var(--brand-wash)]">
      <section className="border-b border-[var(--brand-line)] bg-[var(--brand-navy)] pt-28 pb-20 text-white">
        <div className="mx-auto w-full max-w-3xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-gold)]">
            About NETPET
          </p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            A partner-focused platform for modern business growth
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            NETPET helps organizations connect demand with trusted partners
            through technology, structured processes, and collaborative
            commercial relationships.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-3xl space-y-5 px-6 text-lg leading-relaxed text-[var(--brand-muted)]">
          <p>
            We focus on the operational layer between customer interest and
            partner delivery: capturing enquiries, qualifying opportunities, and
            placing them with partners who can respond responsibly.
          </p>
          <p>
            From first contact through partner onboarding, NETPET keeps the
            process clear and accountable — ready to scale across markets
            without inventing guarantees around leads, conversions, or revenue.
          </p>
          <p>
            Leadership and day-to-day operations are managed by the NETPET team.
            For introductions, partnership discussions, or support, please use
            our contact channels so the right colleague can respond.
          </p>
        </div>

        <div className="mx-auto mt-14 grid w-full max-w-6xl gap-5 px-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-[var(--brand-line)] bg-white p-6"
            >
              <h2 className="text-lg font-semibold text-[var(--brand-navy)]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-14 flex w-full max-w-3xl flex-wrap gap-3 px-6">
          <Link
            href="/finance-partners"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-md bg-[var(--brand-blue)] px-6 text-white",
            )}
          >
            Partner With Us
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-md px-6",
            )}
          >
            Contact the team
          </Link>
        </div>
      </section>
    </div>
  );
}
