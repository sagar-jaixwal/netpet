"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Headphones, Target, Megaphone, UserCheck, X } from "lucide-react";

import { BrandLogo } from "@/components/marketing/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SESSION_KEY = "coplok-partnership-popup-dismissed";

const capabilities = [
  {
    icon: Target,
    label: "Tailored Lead Generation",
  },
  {
    icon: Megaphone,
    label: "Multi-Channel Marketing",
  },
  {
    icon: Headphones,
    label: "Dedicated Calling Team",
  },
  {
    icon: UserCheck,
    label: "Smart Lead Qualification",
  },
];

export function PartnershipPopup() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const descriptionId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY) === "1") return;

    const schedule =
      "requestIdleCallback" in window
        ? (cb: () => void) =>
            window.requestIdleCallback(cb, { timeout: 1800 })
        : (cb: () => void) => window.setTimeout(cb, 900);

    const cancel =
      "cancelIdleCallback" in window
        ? (id: number) => window.cancelIdleCallback(id)
        : (id: number) => window.clearTimeout(id);

    const id = schedule(() => setOpen(true)) as number;
    return () => cancel(id);
  }, []);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => closeRef.current?.focus(), 40);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function dismiss() {
    sessionStorage.setItem(SESSION_KEY, "1");
    setOpen(false);
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
          <motion.button
            type="button"
            aria-label="Dismiss partnership dialog"
            className="absolute inset-0 bg-[#102A43]/70"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={dismiss}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="relative z-10 grid max-h-[min(92svh,880px)] w-full max-w-3xl overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#102A43]/15 md:grid-cols-[0.95fr_1.05fr]"
            style={{ backgroundColor: "#FFFFFF" }}
            initial={reduceMotion ? false : { y: 28, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative hidden min-h-[280px] md:block"
              style={{ backgroundColor: "#102A43" }}
            >
              <Image
                src="/media/partnership-visual.jpg"
                alt="Professionals shaking hands with a digital business network backdrop"
                fill
                sizes="(max-width: 768px) 0px, 420px"
                className="object-cover"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/30 to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-white/90">
                Your Growth, Our Connection.
              </p>
            </div>

            <div
              className="relative overflow-y-auto p-5 sm:p-7"
              style={{ backgroundColor: "#FFFFFF" }}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={dismiss}
                className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-md text-[#5B657A] transition hover:bg-[#F5F7FA] hover:text-[#172033]"
                aria-label="Close partnership dialog"
              >
                <X className="size-4" />
              </button>

              <div className="pr-10">
                <BrandLogo href={null} size="sm" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                  Your Growth, Our Connection.
                </p>
              </div>
              <h2
                id={titleId}
                className="mt-2 text-2xl font-semibold tracking-tight text-[#102A43] sm:text-3xl"
              >
                Ready for better leads and stronger connections?
              </h2>
              <p
                id={descriptionId}
                className="mt-3 text-sm leading-relaxed text-[#5B657A] sm:text-[0.95rem]"
              >
                Looking to grow with quality leads and conversion-ready
                prospects? COPLOK delivers tailored lead generation,
                multi-channel marketing, dedicated calling, and smart
                qualification — so every connection counts.
              </p>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {capabilities.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-2.5 rounded-lg border border-[#D8DEE8] bg-[#F5F7FA] px-3 py-2.5"
                  >
                    <item.icon
                      className="mt-0.5 size-4 shrink-0 text-[#2563EB]"
                      aria-hidden
                    />
                    <span className="text-sm font-medium text-[#172033]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/finance-partners"
                  onClick={dismiss}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-md bg-[#2563EB] px-5 text-white hover:bg-[#1D4ED8]",
                  )}
                >
                  Become Our Partner
                </Link>
                <Link
                  href="#services"
                  onClick={dismiss}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-md border-[#D8DEE8] bg-white px-5",
                  )}
                >
                  Explore Our Services
                </Link>
              </div>

              <button
                type="button"
                onClick={dismiss}
                className="mt-3 text-sm text-[#5B657A] underline-offset-4 transition hover:text-[#172033] hover:underline"
              >
                Maybe Later
              </button>

              <p className="mt-4 text-xs text-[#5B657A]">
                Your Growth, Our Connection.
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
