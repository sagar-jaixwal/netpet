import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/finance-partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--brand-ink)]"
        >
          NETPET
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--brand-muted)] transition-colors hover:text-[var(--brand-ink)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/finance-partners"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Become a partner
          </Link>
        </nav>
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "md:hidden",
          )}
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
