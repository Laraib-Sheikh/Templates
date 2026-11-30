import "server-only";
import { siteConfig } from "@/config/site";

/**
 * Sends transactional email (password resets, booking confirmations).
 *
 * - With `RESEND_API_KEY` set, mail goes out through Resend's HTTP API (no SDK needed).
 * - Without it, the email is printed to the server console, which is all you need in development.
 *
 * To use another provider, replace the body of `sendEmail`.
 */
export async function sendEmail({ to, subject, text }: { to: string; subject: string; text: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(
      `\n──── Email (not sent: set RESEND_API_KEY to deliver) ────\nTo: ${to}\nSubject: ${subject}\n\n${text}\n─────────────────────────────────────────────────────────\n`,
    );
    return;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? `${siteConfig.name} <onboarding@resend.dev>`,
        to,
        subject,
        text,
      }),
    });
    if (!res.ok) console.error("Email failed:", res.status, await res.text());
  } catch (err) {
    // Never fail a booking or reset because the email provider is down.
    console.error("Email failed:", err);
  }
}

/** Absolute URL for links in emails. Set APP_URL in production. */
export function appUrl(path: string) {
  const base = process.env.APP_URL ?? `http://localhost:${process.env.PORT ?? 3000}`;
  return new URL(path, base).toString();
}
