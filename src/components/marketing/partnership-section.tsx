"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Globe2,
  Handshake,
  LineChart,
  Megaphone,
  Users,
} from "lucide-react";

import { Reveal } from "@/components/marketing/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const capabilities = [
  {
    icon: Handshake,
    title: "Strategic business partnerships",
    description:
      "Identify complementary partners and structure referral relationships that create mutual value.",
  },
  {
    icon: Users,
    title: "Customer acquisition",
    description:
      "Connect businesses with qualified demand through structured enquiry and intake workflows.",
  },
  {
    icon: LineChart,
    title: "Lead generation",
    description:
      "Capture, qualify, and route opportunities so the right partner can respond with clarity.",
  },
  {
    icon: Megaphone,
    title: "Digital marketing",
    description:
      "Support growth with focused digital marketing aligned to partnership and acquisition goals.",
  },
  {
    icon: Globe2,
    title: "Referral partnerships",
    description:
      "Build accountable Business Networking & Referral Partnerships across markets and industries.",
  },
  {
    icon: Building2,
    title: "Technology solutions",
    description:
      "Use practical technology to keep partner onboarding, enquiries, and operations moving.",
  },
];

const flow = [
  "Business",
  "NETPET",
  "Customer Acquisition",
  "Business Partner",
  "Growth Opportunity",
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
            Business Networking & Referral Partnerships
          </p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-[var(--brand-navy)] md:text-5xl">
            Building Connections That Drive Business Growth
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--brand-muted)]">
            NETPET helps organizations expand through technology, partnerships,
            and customer acquisition — without overpromising outcomes. We focus
            on clear process, accountable introductions, and long-term
            collaboration.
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
