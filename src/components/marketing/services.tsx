"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Headphones,
  Network,
  Route,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

import { Reveal } from "@/components/marketing/reveal";

type ServiceItem = {
  title: string;
  description: string;
  icon?: keyof typeof iconMap;
};

const iconMap = {
  route: Route,
  network: Network,
  support: Headphones,
  workflow: Workflow,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

const defaults: ServiceItem[] = [
  {
    title: "Lead orchestration",
    description:
      "Capture, qualify, and route customer demand to the right partner with clear accountability.",
    icon: "route",
  },
  {
    title: "Partner network",
    description:
      "Onboard brokers, lenders, and business partners with structured, compliance-ready workflows.",
    icon: "network",
  },
  {
    title: "Dedicated support",
    description:
      "Work with our team to keep every enquiry moving from first contact through to resolution.",
    icon: "support",
  },
];

export function Services({ items = defaults }: { items?: ServiceItem[] }) {
  const reduceMotion = useReducedMotion();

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
            Technology, partnerships, and acquisition — working together
          </h2>
          <p className="mt-4 max-w-xl text-[var(--brand-muted)]">
            One place for public acquisition, partner intake, and lead
            operations that keep your network moving with clarity and care.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon =
              iconMap[item.icon ?? (["route", "network", "support"][index] as keyof typeof iconMap)] ??
              Sparkles;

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
