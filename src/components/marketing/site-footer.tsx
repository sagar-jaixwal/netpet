import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--brand-line)] bg-[var(--brand-surface)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-[family-name:var(--font-display)] text-xl text-[var(--brand-ink)]">
            NETPET
          </p>
          <p className="mt-2 max-w-sm text-sm text-[var(--brand-muted)]">
            A finance partner network for lead orchestration, partner
            onboarding, and reliable customer outcomes.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-[var(--brand-muted)]">
          <Link href="/about" className="hover:text-[var(--brand-ink)]">
            About
          </Link>
          <Link
            href="/finance-partners"
            className="hover:text-[var(--brand-ink)]"
          >
            Partners
          </Link>
          <Link href="/contact" className="hover:text-[var(--brand-ink)]">
            Contact
          </Link>
          <Link href="/login" className="hover:text-[var(--brand-ink)]">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
