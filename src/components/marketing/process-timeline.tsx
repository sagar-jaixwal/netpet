"use client";

import { Reveal } from "@/components/marketing/reveal";

const steps = [
  {
    title: "Share your goals",
    description:
      "Tell us about your market, ideal customer profile, and whether you need high-volume or highly targeted leads.",
  },
  {
    title: "Build the strategy",
    description:
      "We design a tailored lead generation and multi-channel marketing plan aligned to your requirements.",
  },
  {
    title: "Engage & qualify",
    description:
      "Our calling team connects with prospects, gathers key information, and qualifies interest and suitability.",
  },
  {
    title: "Deliver & grow",
    description:
      "You receive conversion-ready prospects while we refine targeting and performance together over time.",
  },
];

export function ProcessTimeline() {
  return (
    <section className="border-t border-[var(--brand-line)] bg-[var(--brand-navy)] py-24 text-white">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-gold)]">
            How we work
          </p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            A clear path from goals to qualified leads
          </h2>
          <p className="mt-4 max-w-xl text-white/75">
            Transparent steps help you understand how COPLOK works — from first
            conversation through ongoing lead delivery and growth.
          </p>
        </Reveal>

        <ol className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden
            className="absolute top-5 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent md:block"
          />
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06} as="li">
              <div className="relative">
                <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-[var(--brand-navy)] text-sm font-semibold text-[var(--brand-gold)]">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
