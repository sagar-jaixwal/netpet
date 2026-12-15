"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Headphones,
  Megaphone,
  Target,
  UserCheck,
  TrendingUp,
  Sparkles,
} from "lucide-react";

import { Reveal } from "@/components/marketing/reveal";

type ServiceItem = {
  title: string;
  description: string;
  icon?: keyof typeof iconMap;
};

const iconMap = {
  target: Target,
  megaphone: Megaphone,
  support: Headphones,
  qualify: UserCheck,
  convert: TrendingUp,
  sparkles: Sparkles,
};

const defaults: ServiceItem[] = [
  {
    title: "Tailored Lead Generation",
    description:
      "We generate leads based on your specific business requirements, target audience, and ideal customer profile. Whether you need a high volume of enquiries or highly targeted prospects, we build a strategy around your goals.",
    icon: "target",
  },
  {
    title: "Multi-Channel Marketing",
    description:
      "We use multiple acquisition channels, including digital marketing, online campaigns, targeted outreach, and other lead generation strategies to connect your business with potential customers.",
    icon: "megaphone",
  },
  {
    title: "Dedicated Calling Team",
    description:
      "Our experienced calling team personally connects with potential customers, understands their needs, gathers relevant information, and ensures every enquiry receives the right attention.",
    icon: "support",
  },
  {
    title: "Smart Lead Qualification",
    description:
      "We don’t just generate leads; we focus on quality. Every prospect is assessed against your requirements — needs, interest, suitability, and conversion potential — before being passed on to your business.",
    icon: "qualify",
  },
  {
    title: "Conversion-Focused Approach",
    description:
      "We go beyond contact details. We connect you with genuine prospects who have strong potential to become customers, helping you improve conversions and grow consistently.",
    icon: "convert",
  },
];

export function Services({ items = defaults }: { items?: ServiceItem[] }) {
  const reduceMotion = useReducedMotion();
  const list = items.length ? items : defaults;

  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-t border-[var(--brand-line)] bg-[var(--brand-surface)] py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-teal)]">
            What we deliver
          </p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-[var(--brand-navy)] md:text-5xl">
            Lead generation built around your growth goals
          </h2>
          <p className="mt-4 max-w-xl text-[var(--brand-muted)]">
            From tailored acquisition and multi-channel campaigns to calling,
            qualification, and conversion-ready prospects — COPLOK connects your
            business with the right opportunities.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item, index) => {
            const fallbackIcons = [
              "target",
              "megaphone",
              "support",
              "qualify",
              "convert",
            ] as const;
            const Icon =
              iconMap[
                item.icon ??
                  (fallbackIcons[index] as keyof typeof iconMap) ??
                  "sparkles"
              ] ?? Sparkles;

            return (
              <motion.article
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.2 } }
                }
                className="rounded-2xl border border-[var(--brand-line)] bg-white p-7 shadow-[0_1px_0_rgba(16,42,67,0.04)] transition hover:shadow-[0_20px_40px_-28px_rgba(16,42,67,0.35)]"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-lg bg-[var(--brand-navy)]/5 text-[var(--brand-blue)]">
                  <Icon className="size-5" aria-hidden />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-gold)]">
                  0{index + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--brand-navy)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--brand-muted)]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
