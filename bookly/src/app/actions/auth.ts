"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createAccount, findUserByEmail } from "@/lib/server/accounts";
import { createSession, destroySession, randomToken, sha256 } from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";
import { appUrl, sendEmail } from "@/lib/server/mailer";
import { burnPasswordCheck, hashPassword, verifyPassword } from "@/lib/server/password";
import { clearRateLimit, rateLimit } from "@/lib/server/rate-limit";
import { siteConfig } from "@/config/site";

export type AuthState = {
  errors?: Record<string, string>;
  message?: string;
  sent?: boolean;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(data: FormData, key: string) {
  return String(data.get(key) ?? "").trim();
}

/** Only allow same-site relative redirects after login. */
function safeNext(value: string) {
  return value.startsWith("/") && !value.startsWith("//") ? value : "/dashboard";
}

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

export async function signup(_prev: AuthState, data: FormData): Promise<AuthState> {
  const name = str(data, "name");
  const email = str(data, "email").toLowerCase();
  const business = str(data, "business");
  const password = String(data.get("password") ?? "");
  const values = { name, email, business };

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  else if (password.length > 200) errors.password = "Password is too long.";
  if (Object.keys(errors).length) return { errors, values };

  const limit = rateLimit(`signup:${await clientIp()}`, 10, 60 * 60_000);
  if (!limit.ok) return { message: "Too many sign-ups from this network. Try again later.", values };

  if (await findUserByEmail(email)) {
    return { errors: { email: "An account with this email already exists. Log in instead." }, values };
  }

  const userId = await createAccount({ name, email, passwordHash: hashPassword(password), businessName: business });
  await createSession(userId);
  redirect("/dashboard");
}

export async function login(_prev: AuthState, data: FormData): Promise<AuthState> {
  const email = str(data, "email").toLowerCase();
  const password = String(data.get("password") ?? "");
  const values = { email };

  const errors: Record<string, string> = {};
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Enter your password.";
  if (Object.keys(errors).length) return { errors, values };

  const key = `login:${email}`;
  const limit = rateLimit(key, 5, 15 * 60_000);
  if (!limit.ok) {
    return { message: `Too many attempts. Try again in ${limit.retryInMin} min or reset your password.`, values };
  }

  const user = await findUserByEmail(email);
  if (!user) burnPasswordCheck(password);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return {
      message: user && !user.password_hash
        ? "This account uses Google or GitHub sign-in. Use that button, or reset your password to set one."
        : "Incorrect email or password.",
      values,
    };
  }

  clearRateLimit(key);
  await createSession(user.id);
  redirect(safeNext(str(data, "next")));
}

/** Logs in with the seeded demo account (only when `siteConfig.demoAccount` is set). */
export async function loginAsDemo() {
  const demo = siteConfig.demoAccount;
  const user = demo ? await findUserByEmail(demo.email) : undefined;
  if (!user) redirect("/login?error=demo_unavailable");
  await createSession(user.id);
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}

export async function requestPasswordReset(_prev: AuthState, data: FormData): Promise<AuthState> {
  const email = str(data, "email").toLowerCase();
  if (!EMAIL_RE.test(email)) return { errors: { email: "Enter a valid email address." }, values: { email } };

  const limit = rateLimit(`reset:${email}`, 3, 60 * 60_000);
  const user = await findUserByEmail(email);
  if (user && limit.ok) {
    const token = randomToken();
    const db = await getDb();
    await db.run("DELETE FROM password_resets WHERE user_id = ?", user.id);
    await db.run(
      "INSERT INTO password_resets (id, user_id, expires_at) VALUES (?, ?, ?)",
      sha256(token),
      user.id,
      Date.now() + 60 * 60_000,
    );
    await sendEmail({
      to: user.email,
      subject: `Reset your ${siteConfig.name} password`,
      text: `Hi ${user.name.split(" ")[0]},\n\nUse this link to choose a new password. It expires in 1 hour.\n\n${appUrl(`/reset-password?token=${token}`)}\n\nIf you didn’t ask for this, you can ignore this email.`,
    });
  }
  // Same answer whether or not the account exists, so emails can't be enumerated.
  return { sent: true };
}

export async function resetPassword(_prev: AuthState, data: FormData): Promise<AuthState> {
  const token = str(data, "token");
  const password = String(data.get("password") ?? "");
  const confirm = String(data.get("confirm") ?? "");

  const errors: Record<string, string> = {};
  if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (confirm !== password) errors.confirm = "Passwords don’t match.";
  if (Object.keys(errors).length) return { errors };

  const db = await getDb();
  const row = await db.one<{ userId: string }>(
    `SELECT user_id AS "userId" FROM password_resets WHERE id = ? AND expires_at > ? AND used_at IS NULL`,
    sha256(token),
    Date.now(),
  );
  if (!row) return { message: "This reset link is invalid or has expired. Request a new one." };

  await db.run("UPDATE users SET password_hash = ? WHERE id = ?", hashPassword(password), row.userId);
  await db.run("UPDATE password_resets SET used_at = ? WHERE id = ?", Date.now(), sha256(token));
  await db.run("DELETE FROM sessions WHERE user_id = ?", row.userId); // sign out everywhere
  await createSession(row.userId);
  redirect("/dashboard");
}
