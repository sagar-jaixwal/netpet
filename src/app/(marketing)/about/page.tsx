import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how COPLOK helps businesses grow through tailored lead generation, multi-channel marketing, dedicated calling, and smart lead qualification.",
};

const pillars = [
  {
    title: "Tailored acquisition",
    body: "Lead strategies shaped around your ideal customer profile, target audience, and business goals.",
  },
  {
    title: "Human connection",
    body: "A dedicated calling team that engages prospects personally and gathers the information that matters.",
  },
  {
    title: "Quality over volume",
    body: "Smart qualification so you receive genuine prospects with strong potential to convert.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[var(--brand-wash)]">
      <section className="border-b border-[var(--brand-line)] bg-[var(--brand-navy)] pt-28 pb-20 text-white">
        <div className="mx-auto w-full max-w-3xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-gold)]">
            About COPLOK
          </p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Your growth, our connection
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            COPLOK helps businesses grow by generating quality leads,
            connecting with prospects across multiple channels, and delivering
            conversion-ready opportunities — not just contact lists.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-3xl space-y-5 px-6 text-lg leading-relaxed text-[var(--brand-muted)]">
          <p>
            We build lead generation strategies around your specific
            requirements — whether you need high-volume enquiries or highly
            targeted prospects. Multi-channel marketing and a dedicated calling
            team work together to reach the right audience and understand their
            needs.
          </p>
          <p>
            Every prospect is assessed for interest, suitability, and conversion
            potential before it reaches your business. Our focus is connecting
            you with genuine opportunities that help you grow consistently.
          </p>
          <p>
            Leadership and day-to-day operations are managed by the COPLOK team.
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
