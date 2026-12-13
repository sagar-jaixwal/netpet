import "server-only";

import { Resend } from "resend";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Resend(apiKey);
}

export async function sendNotificationEmail(options: {
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const resend = getResendClient();
  const to = process.env.CONTACT_EMAIL;

  if (!resend || !to) {
    console.info(
      "[email] Skipping send — RESEND_API_KEY or CONTACT_EMAIL not configured",
      options.subject,
    );
    return { skipped: true as const };
  }

  const from =
    process.env.RESEND_FROM_EMAIL || "NETPET <onboarding@resend.dev>";

  const result = await resend.emails.send({
    from,
    to: [to],
    subject: options.subject,
    html: options.html,
    replyTo: options.replyTo,
  });

  if (result.error) {
    console.error("[email]", result.error);
    throw new Error("Failed to send notification email");
  }

  return { skipped: false as const, id: result.data?.id };
}
