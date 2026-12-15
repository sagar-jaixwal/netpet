import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How COPLOK collects, uses, and protects information submitted through our website and partner forms.",
};

export default function PrivacyPage() {
  return (
    <section className="bg-[var(--brand-wash)] pt-28 pb-24">
      <div className="mx-auto w-full max-w-3xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-teal)]">
          Legal
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--brand-navy)]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--brand-muted)]">
          Last updated: 13 December 2026
        </p>

        <div className="mt-10 space-y-8 text-[var(--brand-muted)] leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Who we are
            </h2>
            <p className="mt-3">
              COPLOK operates this website to provide information about our
              lead generation, marketing, calling, and qualification services,
              and to receive enquiries and partner applications.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Information we collect
            </h2>
            <p className="mt-3">
              When you submit a contact or partner form, we collect the details
              you provide (such as name, email address, organisation, and
              message content). Technical logs required to operate and secure
              the site may also be processed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              How we use information
            </h2>
            <p className="mt-3">
              We use submitted information to respond to enquiries, review
              partnership applications, operate our services, and improve site
              reliability and security. We do not sell personal information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Sharing
            </h2>
            <p className="mt-3">
              We may share information with service providers who help us host,
              secure, or communicate (for example email delivery), solely to
              operate COPLOK. Where required by law, we may disclose information
              to authorities.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Retention & security
            </h2>
            <p className="mt-3">
              We retain information only as long as needed for the purposes
              described above or as required by law. We apply reasonable
              technical and organisational measures to protect data in our care.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Your choices
            </h2>
            <p className="mt-3">
              You may contact us via the{" "}
              <Link
                href="/contact"
                className="font-medium text-[var(--brand-blue)] underline-offset-4 hover:underline"
              >
                contact form
              </Link>{" "}
              to request access, correction, or deletion of personal information
              we hold about you, subject to applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--brand-navy)]">
              Updates
            </h2>
            <p className="mt-3">
              We may update this policy to reflect operational or legal changes.
              The “Last updated” date above indicates the latest revision.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
