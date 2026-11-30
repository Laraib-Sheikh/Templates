"use server";

import { refresh } from "next/cache";
import { plans } from "@/config/site";
import { serviceColorKeys, type ServiceColor } from "@/lib/data";
import { requireBusiness } from "@/lib/server/auth";
import { getDb, newId } from "@/lib/server/db";
import { EMAIL_RE, fail, num, str, type ActionResult } from "./shared";

/* ─── Services ────────────────────────────────────────────────────── */

export async function saveService(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { business } = await requireBusiness();
  const id = str(data, "id");
  const name = str(data, "name", 120);
  const category = str(data, "category", 60) || "General";
  const description = str(data, "description", 400);
  const duration = num(data, "duration");
  const price = num(data, "price");
  const deposit = num(data, "deposit");
  const color = (serviceColorKeys.includes(str(data, "color") as ServiceColor) ? str(data, "color") : "coral") as ServiceColor;
  const active = data.get("active") === "on" ? 1 : 0;

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Enter a name.";
  if (duration === null || Number.isNaN(duration) || duration < 5 || duration > 720 || duration % 5 !== 0) {
    errors.duration = "Use 5 to 720 minutes, in steps of 5.";
  }
  if (price === null || Number.isNaN(price) || price < 0) errors.price = "Enter a price (0 or more).";
  if (deposit !== null && (Number.isNaN(deposit) || deposit < 0 || (price !== null && deposit > price))) {
    errors.deposit = "Deposit must be between 0 and the price.";
  }
  if (Object.keys(errors).length) return fail("Check the highlighted fields.", errors);

  const db = await getDb();
  if (id) {
    const changed = await db.run(
      "UPDATE services SET name = ?, category = ?, description = ?, duration = ?, price = ?, deposit = ?, color = ?, active = ? WHERE id = ? AND business_id = ?",
      name, category, description, duration, price, deposit || null, color, active, id, business.id,
    );
    if (!changed) return fail("Service not found.");
  } else {
    await db.run(
      "INSERT INTO services (id, business_id, name, category, description, duration, price, deposit, color, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      newId("svc"), business.id, name, category, description, duration, price, deposit || null, color, active,
    );
  }
  refresh();
  return { ok: true, message: id ? "Service updated." : "Service added." };
}

export async function toggleService(id: string): Promise<ActionResult> {
  const { business } = await requireBusiness();
  await (await getDb()).run("UPDATE services SET active = 1 - active WHERE id = ? AND business_id = ?", String(id), business.id);
  refresh();
  return { ok: true };
}

export async function deleteService(id: string): Promise<ActionResult> {
  const { business } = await requireBusiness();
  // Past appointments keep the service name, so history is preserved.
  await (await getDb()).run("DELETE FROM services WHERE id = ? AND business_id = ?", String(id), business.id);
  refresh();
  return { ok: true, message: "Service deleted." };
}

/* ─── Clients ─────────────────────────────────────────────────────── */

export async function saveClient(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { business } = await requireBusiness();
  const id = str(data, "id");
  const name = str(data, "name", 120);
  const email = str(data, "email", 200).toLowerCase();
  const phone = str(data, "phone", 40);
  const notes = str(data, "notes", 2000);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Enter a name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email.";
  if (Object.keys(errors).length) return fail("Check the highlighted fields.", errors);

  const db = await getDb();
  const clash = await db.one("SELECT id FROM clients WHERE business_id = ? AND email = ? AND id != ?", business.id, email, id);
  if (clash) return fail("Another client already uses this email.", { email: "Another client already uses this email." });

  if (id) {
    const changed = await db.run(
      "UPDATE clients SET name = ?, email = ?, phone = ?, notes = ? WHERE id = ? AND business_id = ?",
      name, email, phone, notes, id, business.id,
    );
    if (!changed) return fail("Client not found.");
  } else {
    await db.run(
      "INSERT INTO clients (id, business_id, name, email, phone, notes) VALUES (?, ?, ?, ?, ?, ?)",
      newId("cli"), business.id, name, email, phone, notes,
    );
  }
  refresh();
  return { ok: true, message: id ? "Client updated." : "Client added." };
}

export async function deleteClient(id: string): Promise<ActionResult> {
  const { business } = await requireBusiness();
  await (await getDb()).run("DELETE FROM clients WHERE id = ? AND business_id = ?", String(id), business.id);
  refresh();
  return { ok: true, message: "Client and their appointments deleted." };
}

/* ─── Team ────────────────────────────────────────────────────────── */

async function activeStaffCount(businessId: string) {
  const row = await (await getDb()).one<{ n: number }>("SELECT COUNT(*) AS n FROM staff WHERE business_id = ? AND active = 1", businessId);
  return row?.n ?? 0;
}

export async function addStaff(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { business } = await requireBusiness();
  const name = str(data, "name", 120);
  const role = str(data, "role", 120);
  if (!name) return fail("Enter a name.", { name: "Enter a name." });

  const limit = plans.find((p) => p.id === business.plan)?.limits.staff ?? Infinity;
  if ((await activeStaffCount(business.id)) >= limit) {
    return fail(`Your plan includes ${limit} staff calendar${limit === 1 ? "" : "s"}. Upgrade in Billing to add more.`);
  }
  await (await getDb()).run("INSERT INTO staff (id, business_id, name, role) VALUES (?, ?, ?, ?)", newId("stf"), business.id, name, role);
  refresh();
  return { ok: true, message: `${name} added.` };
}

export async function removeStaff(id: string): Promise<ActionResult> {
  const { business } = await requireBusiness();
  if ((await activeStaffCount(business.id)) <= 1) return fail("You need at least one team member to take bookings.");
  // Soft delete keeps their past appointments readable.
  await (await getDb()).run("UPDATE staff SET active = 0 WHERE id = ? AND business_id = ?", String(id), business.id);
  refresh();
  return { ok: true };
}
