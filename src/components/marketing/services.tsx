"use client";

import { motion } from "framer-motion";

type ServiceItem = {
  title: string;
  description: string;
};

const defaults: ServiceItem[] = [
  {
    title: "Lead orchestration",
    description:
      "Capture, qualify, and route customer demand to the right partner.",
  },
  {
    title: "Partner network",
    description:
      "Onboard brokers and lenders with clear compliance-ready workflows.",
  },
  {
    title: "Dedicated support",
    description:
      "Work with our team to keep every enquiry moving from first contact to close.",
  },
];

export function Services({ items = defaults }: { items?: ServiceItem[] }) {
  return (
    <section className="border-t border-[var(--brand-line)] bg-[var(--brand-surface)] py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--brand-ink)] md:text-5xl">
          Built for finance distribution teams
        </h2>
        <p className="mt-4 max-w-xl text-[var(--brand-muted)]">
          One place for public acquisition, partner intake, and lead operations
          that keep your network moving.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <p className="text-sm uppercase tracking-[0.16em] text-[var(--brand-accent)]">
                0{index + 1}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-[var(--brand-ink)]">
                {item.title}
              </h3>
              <p className="mt-3 text-[var(--brand-muted)]">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
