import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the COPLOK team about lead generation, multi-channel marketing, partnership opportunities, or support.",
};

export default function ContactPage() {
  return (
    <section className="bg-[var(--brand-wash)] pt-28 pb-20">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-teal)]">
            Contact
          </p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-[var(--brand-navy)] md:text-5xl">
            Talk to the COPLOK team
          </h1>
          <p className="mt-4 max-w-md text-[var(--brand-muted)]">
            Questions about lead generation, calling campaigns, qualification
            criteria, or partner onboarding? Send a message and we will get back
            to you.
          </p>

          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="font-semibold text-[var(--brand-navy)]">
                Partnerships
              </dt>
              <dd className="mt-1 text-[var(--brand-muted)]">
                Apply via our{" "}
                <Link
                  href="/finance-partners"
                  className="font-medium text-[var(--brand-blue)] underline-offset-4 hover:underline"
                >
                  partner intake form
                </Link>{" "}
                for structured review.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--brand-navy)]">
                General enquiries
              </dt>
              <dd className="mt-1 text-[var(--brand-muted)]">
                Use the contact form. Messages are handled by the COPLOK
                operations team — we do not publish unverified phone numbers or
                addresses on this page.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--brand-navy)]">
                Privacy & terms
              </dt>
              <dd className="mt-1 text-[var(--brand-muted)]">
                Review our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-[var(--brand-blue)] underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms"
                  className="font-medium text-[var(--brand-blue)] underline-offset-4 hover:underline"
                >
                  Terms & Conditions
                </Link>
                .
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl border border-[var(--brand-line)] bg-white p-6 shadow-sm md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
