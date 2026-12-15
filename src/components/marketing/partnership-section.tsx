"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Headphones,
  Megaphone,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

import { Reveal } from "@/components/marketing/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const capabilities = [
  {
    icon: Target,
    title: "Tailored lead generation",
    description:
      "Strategies built around your business requirements, audience, and ideal customer profile.",
  },
  {
    icon: Megaphone,
    title: "Multi-channel marketing",
    description:
      "Digital campaigns, targeted outreach, and acquisition channels that reach the right prospects.",
  },
  {
    icon: Headphones,
    title: "Dedicated calling team",
    description:
      "Experienced callers who engage prospects, understand needs, and give every enquiry proper attention.",
  },
  {
    icon: UserCheck,
    title: "Smart lead qualification",
    description:
      "Prospects assessed for interest, suitability, and conversion potential before they reach you.",
  },
  {
    icon: TrendingUp,
    title: "Conversion-focused delivery",
    description:
      "Genuine opportunities with strong potential to become customers — not just contact details.",
  },
  {
    icon: Users,
    title: "Partner collaboration",
    description:
      "Work with COPLOK to align lead flow, qualification criteria, and growth goals over time.",
  },
];

const flow = [
  "Your Business",
  "COPLOK",
  "Lead Generation",
  "Qualified Prospects",
  "Growth",
];

export function PartnershipSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="partnerships"
      className="relative overflow-hidden border-t border-[var(--brand-line)] bg-white py-24"
    >
      <div aria-hidden className="section-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-teal)]">
            Your Growth, Our Connection.
          </p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-[var(--brand-navy)] md:text-5xl">
            Connecting you with prospects who are ready to engage
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--brand-muted)]">
            COPLOK combines tailored lead generation, multi-channel marketing,
            and a dedicated calling team so your business receives qualified
            opportunities with real conversion potential.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <ol className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-2">
            {flow.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <motion.span
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  className="inline-flex items-center rounded-full border border-[var(--brand-line)] bg-[var(--brand-soft)] px-4 py-2 text-sm font-medium text-[var(--brand-ink)]"
                >
                  <span className="mr-2 inline-flex size-5 items-center justify-center rounded-full bg-[var(--brand-navy)] text-[10px] font-semibold text-white">
                    {index + 1}
                  </span>
                  {step}
                </motion.span>
                {index < flow.length - 1 ? (
                  <ArrowRight
                    className="hidden size-4 text-[var(--brand-gold)] md:block"
                    aria-hidden
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} as="article">
              <div className="group h-full rounded-2xl border border-[var(--brand-line)] bg-[var(--brand-soft)]/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand-blue)_35%,var(--brand-line))] hover:bg-white hover:shadow-[0_18px_40px_-28px_rgba(16,42,67,0.45)]">
                <div className="inline-flex size-10 items-center justify-center rounded-lg bg-[var(--brand-navy)] text-white transition group-hover:bg-[var(--brand-blue)]">
                  <item.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--brand-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/finance-partners"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-md bg-[var(--brand-blue)] px-6 text-white hover:bg-[color-mix(in_srgb,var(--brand-blue)_88%,black)]",
            )}
          >
            Become Our Partner
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-md border-[var(--brand-line)] px-6",
            )}
          >
            Talk to Our Team
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
