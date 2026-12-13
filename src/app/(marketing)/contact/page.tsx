import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the NETPET team about partnerships, leads, or support.",
};

export default function ContactPage() {
  return (
    <section className="bg-[var(--brand-wash)] pt-28 pb-20">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-[var(--brand-accent)]">
            Contact
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--brand-ink)] md:text-5xl">
            Talk to the NETPET team
          </h1>
          <p className="mt-4 max-w-md text-[var(--brand-muted)]">
            Questions about partner onboarding, lead routing, or admin access?
            Send a message and we will get back to you.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--brand-line)] bg-white p-6 shadow-sm md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
