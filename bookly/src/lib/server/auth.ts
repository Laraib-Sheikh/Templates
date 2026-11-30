import "server-only";
import { cache } from "react";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_TTL_MS } from "@/lib/session-cookie";
import { getDb } from "./db";

/**
 * Database-backed sessions. The browser holds a random token in an httpOnly cookie;
 * the database stores only its SHA-256 hash, so a leaked database can't be used to log in.
 */

export type SessionUser = { id: string; name: string; email: string; hasPassword: boolean };

export type Business = {
  id: string;
  name: string;
  slug: string;
  address: string;
  plan: string;
  billingCycle: "monthly" | "yearly";
  openHour: number;
  closeHour: number;
  closedDays: number[];
  notify: { product: boolean; billing: boolean; weekly: boolean };
};

export function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function randomToken() {
  return randomBytes(32).toString("base64url");
}

export async function createSession(userId: string) {
  const token = randomToken();
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const db = await getDb();
  await db.run("DELETE FROM sessions WHERE expires_at < ?", Date.now());
  await db.run("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)", sha256(token), userId, expiresAt);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await (await getDb()).run("DELETE FROM sessions WHERE id = ?", sha256(token));
  store.delete(SESSION_COOKIE);
}

/** Signs the user out everywhere (e.g. after a password change), optionally keeping this device. */
export async function destroyOtherSessions(userId: string) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  await (await getDb()).run("DELETE FROM sessions WHERE user_id = ? AND id != ?", userId, token ? sha256(token) : "");
}

/** The signed-in user, or `null`. Cached per request. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const row = await (await getDb()).one<{ id: string; name: string; email: string; passwordHash: string | null }>(
    `SELECT u.id, u.name, u.email, u.password_hash AS "passwordHash"
     FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.id = ? AND s.expires_at > ?`,
    sha256(token),
    Date.now(),
  );
  if (!row) return null;
  return { id: row.id, name: row.name, email: row.email, hasPassword: !!row.passwordHash };
});

/** Use in every dashboard page and Server Action: redirects to /login when signed out. */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export type BusinessRow = {
  id: string;
  name: string;
  slug: string;
  address: string;
  plan: string;
  billing_cycle: string;
  open_hour: number;
  close_hour: number;
  closed_days: string;
  notify_product: number;
  notify_billing: number;
  notify_weekly: number;
};

export function mapBusiness(row: BusinessRow): Business {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    address: row.address,
    plan: row.plan,
    billingCycle: row.billing_cycle === "yearly" ? "yearly" : "monthly",
    openHour: row.open_hour,
    closeHour: row.close_hour,
    closedDays: row.closed_days ? row.closed_days.split(",").map(Number) : [],
    notify: {
      product: !!row.notify_product,
      billing: !!row.notify_billing,
      weekly: !!row.notify_weekly,
    },
  };
}

/** The signed-in user and the business they own. */
export const requireBusiness = cache(async () => {
  const user = await requireUser();
  const row = await (await getDb()).one<BusinessRow>("SELECT * FROM businesses WHERE owner_id = ?", user.id);
  if (!row) redirect("/login");
  return { user, business: mapBusiness(row) };
});
