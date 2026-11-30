"use server";

import { refresh } from "next/cache";
import { bookingSourceOptions, statusLabels, type AppointmentStatus } from "@/lib/data";
import { formatIso, formatMinutes, isValidIso, parseTime } from "@/lib/dates";
import { requireBusiness, type Business } from "@/lib/server/auth";
import { bookingLimitReached, freeStaff, withinHours } from "@/lib/server/availability";
import { getDb, lockBusiness, newId, transaction, type Db } from "@/lib/server/db";
import { getAppointment } from "@/lib/server/queries";
import { EMAIL_RE, fail, str, type ActionResult } from "./shared";

async function logActivity(db: Db, businessId: string, who: string, what: string) {
  await db.run("INSERT INTO activity (business_id, who, what, created_at) VALUES (?, ?, ?, ?)", businessId, who, what, Date.now());
}

const shortDate = (date: string) => formatIso(date, { weekday: "short", month: "short", day: "numeric" });

/** Validates date/time/staff for a new or moved appointment. Returns the staff id to use. */
async function pickStaff(
  db: Db,
  business: Business,
  { date, start, duration, staffId, excludeId }: { date: string; start: number; duration: number; staffId: string; excludeId?: string },
): Promise<{ staffId: string } | { error: string; field?: string }> {
  if (!withinHours(business, date, start, duration)) {
    return { error: "That time is outside your opening hours (see Settings).", field: "time" };
  }
  const free = await freeStaff(business.id, date, start, duration, { excludeAppointmentId: excludeId, db });
  if (staffId) {
    const exists = await db.one("SELECT 1 FROM staff WHERE id = ? AND business_id = ? AND active = 1", staffId, business.id);
    if (!exists) return { error: "Pick a team member.", field: "staffId" };
    if (!free.some((s) => s.id === staffId)) {
      return { error: "That team member already has an appointment at this time.", field: "time" };
    }
    return { staffId };
  }
  if (!free[0]) return { error: "Everyone is booked at that time.", field: "time" };
  return { staffId: free[0].id };
}

export async function createAppointment(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { business } = await requireBusiness();
  const db = await getDb();

  const service = await db.one<{ id: string; name: string; duration: number; price: number; deposit: number | null }>(
    "SELECT id, name, duration, price, deposit FROM services WHERE id = ? AND business_id = ?",
    str(data, "serviceId"),
    business.id,
  );
  const date = str(data, "date");
  const start = parseTime(str(data, "time"));
  const source = bookingSourceOptions.includes(str(data, "source")) ? str(data, "source") : "Phone & walk-in";
  const clientId = str(data, "clientId");
  const newName = str(data, "clientName", 120);
  const newEmail = str(data, "clientEmail", 200).toLowerCase();
  const newPhone = str(data, "clientPhone", 40);

  const errors: Record<string, string> = {};
  if (!service) errors.serviceId = "Pick a service.";
  if (!isValidIso(date)) errors.date = "Pick a date.";
  if (start === null) errors.time = "Pick a time.";
  if (clientId === "new" || !clientId) {
    if (!newName) errors.clientName = "Enter the client’s name.";
    if (!EMAIL_RE.test(newEmail)) errors.clientEmail = "Enter a valid email.";
  } else if (!(await db.one("SELECT 1 FROM clients WHERE id = ? AND business_id = ?", clientId, business.id))) {
    errors.clientId = "Pick a client.";
  }
  if (Object.keys(errors).length || !service || start === null) return fail("Check the highlighted fields.", errors);

  if (await bookingLimitReached(business, date)) {
    return fail("You’ve reached this month’s booking limit on your plan. Upgrade in Billing to add more.");
  }

  const result = await transaction(async (tx) => {
    await lockBusiness(tx, business.id);
    const staff = await pickStaff(tx, business, { date, start, duration: service.duration, staffId: str(data, "staffId") });
    if ("error" in staff) return staff;

    let cid = clientId;
    let clientName: string;
    if (!cid || cid === "new") {
      const existing = await tx.one<{ id: string; name: string }>(
        "SELECT id, name FROM clients WHERE business_id = ? AND email = ?",
        business.id,
        newEmail,
      );
      cid = existing?.id ?? newId("cli");
      clientName = existing?.name ?? newName;
      if (!existing) {
        await tx.run(
          "INSERT INTO clients (id, business_id, name, email, phone) VALUES (?, ?, ?, ?, ?)",
          cid, business.id, newName, newEmail, newPhone,
        );
      }
    } else {
      clientName = (await tx.one<{ name: string }>("SELECT name FROM clients WHERE id = ?", cid))!.name;
    }
    await tx.run(
      `INSERT INTO appointments (id, business_id, client_id, service_id, staff_id, service_name, date, start_min, duration, price, deposit, status, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?)`,
      newId("apt"), business.id, cid, service.id, staff.staffId, service.name, date, start, service.duration, service.price, service.deposit, source,
    );
    await logActivity(tx, business.id, clientName, `was booked in for ${service.name}, ${shortDate(date)} ${formatMinutes(start)}`);
    return null;
  });
  if (result) return fail(result.error, result.field ? { [result.field]: result.error } : undefined);

  refresh();
  return { ok: true, message: "Appointment added." };
}

const allowedStatuses = Object.keys(statusLabels) as AppointmentStatus[];

export async function setAppointmentStatus(id: string, status: AppointmentStatus): Promise<ActionResult> {
  const { business } = await requireBusiness();
  if (!allowedStatuses.includes(status)) return fail("Unknown status.");
  const appt = await getAppointment(business.id, String(id));
  if (!appt) return fail("Appointment not found.");

  const db = await getDb();
  await db.run("UPDATE appointments SET status = ? WHERE id = ? AND business_id = ?", status, appt.id, business.id);
  const verbs: Record<AppointmentStatus, string> = {
    confirmed: "was moved back to confirmed",
    checked_in: "checked in",
    completed: "finished their appointment",
    no_show: "was marked as a no-show",
    cancelled: "had their appointment cancelled",
  };
  await logActivity(db, business.id, appt.client, `${verbs[status]} (${appt.serviceName})`);
  refresh();
  return { ok: true };
}

export async function rescheduleAppointment(_prev: ActionResult | null, data: FormData): Promise<ActionResult> {
  const { business } = await requireBusiness();
  const appt = await getAppointment(business.id, str(data, "id"));
  if (!appt) return fail("Appointment not found.");

  const date = str(data, "date");
  const start = parseTime(str(data, "time"));
  if (!isValidIso(date) || start === null) return fail("Pick a date and time.");

  const error = await transaction(async (tx) => {
    await lockBusiness(tx, business.id);
    const staff = await pickStaff(tx, business, { date, start, duration: appt.duration, staffId: str(data, "staffId"), excludeId: appt.id });
    if ("error" in staff) return staff.error;
    await tx.run(
      `UPDATE appointments SET date = ?, start_min = ?, staff_id = ?,
         status = CASE WHEN status = 'cancelled' THEN 'confirmed' ELSE status END
       WHERE id = ? AND business_id = ?`,
      date, start, staff.staffId, appt.id, business.id,
    );
    await logActivity(tx, business.id, appt.client, `was rescheduled to ${shortDate(date)}, ${formatMinutes(start)}`);
    return null;
  });
  if (error) return fail(error);

  refresh();
  return { ok: true, message: "Appointment moved." };
}
