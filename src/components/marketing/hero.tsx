"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroProps = {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  primaryCta?: string;
  secondaryCta?: string;
};

export function Hero({
  eyebrow = "Finance partner network",
  headline = "Connect customers with the right finance partners",
  subheadline = "NETPET helps brokers and lenders convert qualified leads with a trusted partner network.",
  primaryCta = "Become a partner",
  secondaryCta = "Contact us",
}: HeroProps) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(20,120,110,0.28),transparent_42%),radial-gradient(circle_at_82%_12%,rgba(12,48,56,0.45),transparent_38%),linear-gradient(160deg,#f3f7f5_0%,#e7efec_45%,#d5e4df_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 w-full bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%230c3038%27 fill-opacity=%270.04%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-70 md:w-1/2"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-6 pb-20 pt-28 md:justify-center md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-[var(--brand-accent)]"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-[1.05] tracking-tight text-[var(--brand-ink)] md:text-7xl"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-6 max-w-xl text-lg text-[var(--brand-muted)]"
        >
          {subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link
            href="/finance-partners"
            className={cn(buttonVariants({ size: "lg" }), "rounded-md px-6")}
          >
            {primaryCta}
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-md border-[var(--brand-ink)]/20 bg-white/50 px-6 backdrop-blur",
            )}
          >
            {secondaryCta}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
