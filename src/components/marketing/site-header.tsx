"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/finance-partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const overHero = isHome && !scrolled;
  const solid = !overHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-[var(--brand-line)]/80 bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className={cn(
            "text-2xl font-semibold tracking-tight transition-colors",
            overHero ? "text-white" : "text-[var(--brand-navy)]",
          )}
        >
          NETPET
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors",
                overHero
                  ? "text-white/80 hover:text-white"
                  : "text-[var(--brand-muted)] hover:text-[var(--brand-navy)]",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/finance-partners"
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-md bg-[var(--brand-blue)] text-white hover:bg-[color-mix(in_srgb,var(--brand-blue)_88%,black)]",
            )}
          >
            Become a partner
          </Link>
        </nav>

        <button
          type="button"
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-md md:hidden",
            overHero
              ? "text-white hover:bg-white/10"
              : "text-[var(--brand-navy)] hover:bg-[var(--brand-soft)]",
          )}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--brand-line)] bg-white px-6 py-5 md:hidden"
        >
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-[var(--brand-ink)] hover:bg-[var(--brand-soft)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/finance-partners"
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-3 rounded-md bg-[var(--brand-blue)] text-white",
              )}
            >
              Become a partner
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
