import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing use of the COPLOK website and related enquiry and partnership forms.",
};

export default function TermsPage() {
  return (
    <section className="bg-[var(--brand-wash)] pt-28 pb-24">
      <div className="mx-auto w-full max-w-3xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-teal)]">
          Legal
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--brand-navy)]">
          Terms & Conditions
        </h1>
        <p className="mt-3 text-sm text-[var(--brand-muted)]">
          Last updated: 13 December 2026
        </p>

        <div className="mt-10 space-y-8 text-[var(--brand-muted)] leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Acceptance
            </h2>
            <p className="mt-3">
              By using this website you agree to these terms. If you do not
              agree, please do not use the site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Website purpose
            </h2>
            <p className="mt-3">
              Content on this site describes COPLOK services and enables
              enquiries and partnership applications. Information is provided
              for general business communication and may change without notice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              No guaranteed outcomes
            </h2>
            <p className="mt-3">
              COPLOK does not guarantee leads, conversions, revenue, funding, or
              any specific commercial result. Partnership and service
              engagements are subject to separate agreements where applicable.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Submissions
            </h2>
            <p className="mt-3">
              You are responsible for the accuracy of information you submit. Do
              not submit unlawful, misleading, or confidential third-party
              information without authority.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Intellectual property
            </h2>
            <p className="mt-3">
              Site design, branding, and content are owned by COPLOK or its
              licensors. You may not copy or reuse materials without permission,
              except as allowed by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Limitation of liability
            </h2>
            <p className="mt-3">
              To the fullest extent permitted by law, COPLOK is not liable for
              indirect or consequential losses arising from use of this website.
              Nothing in these terms excludes liability that cannot be excluded
              by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Contact
            </h2>
            <p className="mt-3">
              Questions about these terms can be sent through our{" "}
              <Link
                href="/contact"
                className="font-medium text-[var(--brand-blue)] underline-offset-4 hover:underline"
              >
                contact form
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
