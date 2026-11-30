"use server";

import { headers } from "next/headers";
import { siteConfig } from "@/config/site";
import { getDb } from "@/lib/server/db";
import { sendEmail } from "@/lib/server/mailer";
import { rateLimit } from "@/lib/server/rate-limit";
import { EMAIL_RE, str, type ActionResult } from "./shared";

/** Saves the message and forwards it to `siteConfig.supportEmail`. */
export async function sendContactMessage(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const name = `${str(data, "first", 80)} ${str(data, "last", 80)}`.trim();
  const email = str(data, "email", 200).toLowerCase();
  const message = str(data, "message", 5000);

  const errors: Record<string, string> = {};
  if (!str(data, "first")) errors.first = "Enter your first name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email.";
  if (message.length < 5) errors.message = "Tell us a bit more.";
  if (Object.keys(errors).length) return { ok: false, error: "Check the highlighted fields.", fieldErrors: errors };

  // Honeypot: real people leave this hidden field empty.
  if (str(data, "website")) return { ok: true };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`contact:${ip}`, 5, 60 * 60_000).ok) {
    return { ok: false, error: "Too many messages. Please try again later." };
  }

  await (await getDb()).run("INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)", name, email, message);
  await sendEmail({
    to: siteConfig.supportEmail,
    subject: `New contact message from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  return { ok: true };
}
