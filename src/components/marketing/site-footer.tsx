import Link from "next/link";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/finance-partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/login", label: "Admin" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--brand-line)] bg-[var(--brand-navy)] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-semibold tracking-tight">NETPET</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            Global business and technology solutions spanning strategic
            partnerships, customer acquisition, lead generation, and digital
            collaboration.
          </p>
          <p className="mt-5 text-xs uppercase tracking-[0.16em] text-[var(--brand-gold)]">
            Business Networking & Referral Partnerships
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Trust & access</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/60">
            Enquiries: use our{" "}
            <Link href="/contact" className="text-white underline-offset-4 hover:underline">
              contact form
            </Link>
            . Partner applications are reviewed by the NETPET team.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NETPET. All rights reserved.</p>
          <p>Technology · Partnerships · Customer Acquisition</p>
        </div>
      </div>
    </footer>
  );
}
