"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { plans } from "@/config/site";
import { destroyOtherSessions, destroySession, requireBusiness } from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";
import { hashPassword, verifyPassword } from "@/lib/server/password";
import { slugify } from "@/lib/server/seed";
import { EMAIL_RE, fail, num, str, type ActionResult } from "./shared";

export async function updateProfile(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { user, business } = await requireBusiness();
  const name = str(data, "name", 120);
  const email = str(data, "email", 200).toLowerCase();
  const businessName = str(data, "businessName", 120);
  const address = str(data, "address", 200);
  const slug = slugify(str(data, "slug", 60) || businessName);
  const openHour = num(data, "openHour");
  const closeHour = num(data, "closeHour");
  const closedDays = [...new Set(data.getAll("closedDays").map(Number))].filter((d) => Number.isInteger(d) && d >= 0 && d <= 6);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email.";
  if (!businessName) errors.businessName = "Enter your business name.";
  if (
    openHour === null || closeHour === null || Number.isNaN(openHour) || Number.isNaN(closeHour) ||
    !Number.isInteger(openHour) || !Number.isInteger(closeHour) || openHour < 0 || closeHour > 24 || openHour >= closeHour
  ) {
    errors.hours = "Closing time must be after opening time.";
  }
  if (closedDays.length === 7) errors.hours = "You need to be open at least one day.";

  const db = await getDb();
  if (!errors.email && (await db.one("SELECT 1 FROM users WHERE email = ? AND id != ?", email, user.id))) {
    errors.email = "Another account uses this email.";
  }
  if (await db.one("SELECT 1 FROM businesses WHERE slug = ? AND id != ?", slug, business.id)) {
    errors.slug = "That booking link is taken. Try another.";
  }
  if (Object.keys(errors).length) return fail("Check the highlighted fields.", errors);

  await db.run("UPDATE users SET name = ?, email = ? WHERE id = ?", name, email, user.id);
  await db.run(
    `UPDATE businesses SET name = ?, address = ?, slug = ?, open_hour = ?, close_hour = ?, closed_days = ?,
       notify_product = ?, notify_billing = ?, notify_weekly = ? WHERE id = ?`,
    businessName,
    address,
    slug,
    openHour,
    closeHour,
    closedDays.sort().join(","),
    data.get("notify_product") === "on" ? 1 : 0,
    data.get("notify_billing") === "on" ? 1 : 0,
    data.get("notify_weekly") === "on" ? 1 : 0,
    business.id,
  );
  refresh();
  return { ok: true, message: "Saved" };
}

export async function changePassword(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { user } = await requireBusiness();
  const current = String(data.get("current") ?? "");
  const next = String(data.get("password") ?? "");

  const db = await getDb();
  const row = await db.one<{ hash: string | null }>("SELECT password_hash AS hash FROM users WHERE id = ?", user.id);
  if (row?.hash && !verifyPassword(current, row.hash)) {
    return fail("Current password is incorrect.", { current: "Current password is incorrect." });
  }
  if (next.length < 8) return fail("Use at least 8 characters.", { password: "Use at least 8 characters." });

  await db.run("UPDATE users SET password_hash = ? WHERE id = ?", hashPassword(next), user.id);
  await destroyOtherSessions(user.id);
  return { ok: true, message: "Password updated. Other devices were signed out." };
}

export async function deleteAccount(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { user } = await requireBusiness();
  if (str(data, "confirm") !== "DELETE") return fail("Type DELETE to confirm.", { confirm: "Type DELETE to confirm." });
  await destroySession();
  // Cascades to the business, sessions, staff, services, clients and appointments.
  await (await getDb()).run("DELETE FROM users WHERE id = ?", user.id);
  redirect("/");
}

/**
 * Switches plan. Payments aren't connected in the template: plug your provider
 * (e.g. Stripe Checkout) in here and only update the plan once payment succeeds.
 */
export async function changePlan(planId: string, cycle: "monthly" | "yearly"): Promise<ActionResult> {
  const { business } = await requireBusiness();
  const plan = plans.find((p) => p.id === planId);
  if (!plan) return fail("Unknown plan.");

  const db = await getDb();
  const row = await db.one<{ n: number }>("SELECT COUNT(*) AS n FROM staff WHERE business_id = ? AND active = 1", business.id);
  if ((row?.n ?? 0) > plan.limits.staff) {
    return fail(`${plan.name} includes ${plan.limits.staff} staff calendar${plan.limits.staff === 1 ? "" : "s"}. Remove team members in Settings first.`);
  }
  await db.run("UPDATE businesses SET plan = ?, billing_cycle = ? WHERE id = ?", plan.id, cycle === "yearly" ? "yearly" : "monthly", business.id);
  refresh();
  return { ok: true, message: `You’re now on ${plan.name}.` };
}
