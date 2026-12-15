"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { motionTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroProps = {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  primaryCta?: string;
  secondaryCta?: string;
};

export function Hero({
  eyebrow = "COPLOK — Your Growth, Our Connection.",
  headline = "Quality Leads. Real Connections. Consistent Growth.",
  subheadline =
    "COPLOK helps businesses grow through tailored lead generation, multi-channel marketing, dedicated calling, and smart qualification — so you connect with prospects ready to convert.",
  primaryCta = "Explore Our Services",
  secondaryCta = "Partner With Us",
}: HeroProps) {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [useMobileSource, setUseMobileSource] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setUseMobileSource(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = async () => {
      try {
        await video.play();
        setVideoReady(true);
      } catch {
        setVideoReady(false);
      }
    };

    void tryPlay();
  }, [reduceMotion, useMobileSource]);

  const showVideo = !reduceMotion;

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[var(--brand-navy)]">
      {/* Poster always present for LCP / video-blocked fallback */}
      <Image
        src="/media/hero-poster.jpg"
        alt="Business professionals shaking hands in a modern international office"
        fill
        priority
        sizes="100vw"
        className={cn(
          "object-cover transition-opacity duration-700",
          videoReady ? "opacity-0" : "opacity-100",
        )}
      />

      {showVideo ? (
        <video
          key={useMobileSource ? "mobile" : "desktop"}
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            videoReady ? "opacity-100" : "opacity-0",
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/hero-poster.jpg"
          aria-hidden
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
        >
          <source
            src={
              useMobileSource
                ? "/media/hero-corporate-mobile.mp4"
                : "/media/hero-corporate.mp4"
            }
            type="video/mp4"
          />
        </video>
      ) : null}

      <div aria-hidden className="hero-overlay absolute inset-0" />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-6 pb-24 pt-32 md:justify-center md:pb-28">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-gold)] md:text-sm"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...motionTransition, delay: 0.08 }}
          className="max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...motionTransition, delay: 0.16 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
        >
          {subheadline}
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...motionTransition, delay: 0.24 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link
            href="#services"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-md bg-[var(--brand-blue)] px-6 text-white hover:bg-[color-mix(in_srgb,var(--brand-blue)_88%,black)]",
            )}
          >
            {primaryCta}
          </Link>
          <Link
            href="/finance-partners"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-md border-white/35 bg-white/10 px-6 text-white backdrop-blur-sm hover:bg-white/18 hover:text-white",
            )}
          >
            {secondaryCta}
          </Link>
        </motion.div>
      </div>

      <a
        href="#services"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition hover:text-white"
        aria-label="Scroll to services"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
          Scroll
        </span>
        <ChevronDown
          className={cn(
            "size-5",
            !reduceMotion && "animate-bounce",
          )}
          aria-hidden
        />
      </a>
    </section>
  );
}
