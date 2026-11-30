"use server";

import { headers } from "next/headers";
import { addDays, formatIso, formatMinutes, isValidIso, todayIso } from "@/lib/dates";
import { formatCurrency } from "@/lib/utils";
import { bookingLimitReached, daySlots, freeStaff, SLOT_STEP, withinHours } from "@/lib/server/availability";
import { getDb, lockBusiness, newId, transaction } from "@/lib/server/db";
import { sendEmail } from "@/lib/server/mailer";
import { getBusinessBySlug } from "@/lib/server/queries";
import { rateLimit } from "@/lib/server/rate-limit";

/** Public Server Actions used by the client booking page (no login required). */

const MAX_DAYS_AHEAD = 92;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ServiceRow = { id: string; name: string; duration: number; price: number; deposit: number | null };

async function activeService(businessId: string, serviceId: string) {
  return (await getDb()).one<ServiceRow>(
    "SELECT id, name, duration, price, deposit FROM services WHERE id = ? AND business_id = ? AND active = 1",
    serviceId,
    businessId,
  );
}

export async function getSlots(slug: string, serviceId: string, date: string) {
  const business = await getBusinessBySlug(String(slug));
  const service = business ? await activeService(business.id, String(serviceId)) : undefined;
  if (!business || !service || !isValidIso(date)) return { slots: [] };
  if (date > addDays(todayIso(), MAX_DAYS_AHEAD)) return { slots: [] };
  return { slots: await daySlots(business, date, service.duration) };
}

export type BookingResult =
  | { ok: true; staffName: string; email: string }
  | { ok: false; error?: string; fieldErrors?: { name?: string; email?: string; phone?: string }; slotTaken?: boolean };

export async function createBooking(
  slug: string,
  input: { serviceId: string; date: string; start: number; name: string; email: string; phone?: string },
): Promise<BookingResult> {
  const name = String(input.name ?? "").trim().slice(0, 120);
  const email = String(input.email ?? "").trim().toLowerCase().slice(0, 200);
  const phone = String(input.phone ?? "").trim().slice(0, 40);

  const fieldErrors: { name?: string; email?: string } = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (Object.keys(fieldErrors).length) return { ok: false, fieldErrors };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`book:${ip}`, 10, 60 * 60_000).ok) {
    return { ok: false, error: "Too many bookings from this network. Please call us instead." };
  }

  const business = await getBusinessBySlug(String(slug));
  if (!business) return { ok: false, error: "This booking page no longer exists." };
  const service = await activeService(business.id, String(input.serviceId));
  if (!service) return { ok: false, error: "That service is no longer available. Please pick another." };

  const { date, start } = input;
  const today = todayIso();
  if (!isValidIso(date) || date < today || date > addDays(today, MAX_DAYS_AHEAD)) {
    return { ok: false, error: "Please pick a valid date." };
  }
  if (!Number.isInteger(start) || start % SLOT_STEP !== 0 || !withinHours(business, date, start, service.duration)) {
    return { ok: false, error: "That time is outside opening hours." };
  }
  const slot = (await daySlots(business, date, service.duration)).find((s) => s.start === start);
  if (!slot?.available) {
    return { ok: false, slotTaken: true, error: "Sorry, someone just booked that time. Please pick another." };
  }
  if (await bookingLimitReached(business, date)) {
    return { ok: false, error: `${business.name} isn’t taking more online bookings this month. Please call to book.` };
  }

  const result = await transaction(async (db) => {
    // Re-check inside a per-business lock so two people can't take the same slot.
    await lockBusiness(db, business.id);
    const staff = (await freeStaff(business.id, date, start, service.duration, { db }))[0];
    if (!staff) return null;

    const existing = await db.one<{ id: string }>("SELECT id FROM clients WHERE business_id = ? AND email = ?", business.id, email);
    const clientId = existing?.id ?? newId("cli");
    if (existing) {
      if (phone) await db.run("UPDATE clients SET phone = ? WHERE id = ? AND phone = ''", phone, clientId);
    } else {
      await db.run(
        "INSERT INTO clients (id, business_id, name, email, phone, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        clientId, business.id, name, email, phone, today,
      );
    }

    await db.run(
      `INSERT INTO appointments (id, business_id, client_id, service_id, staff_id, service_name, date, start_min, duration, price, deposit, status, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', 'Booking page')`,
      newId("apt"), business.id, clientId, service.id, staff.id, service.name, date, start, service.duration, service.price, service.deposit,
    );

    await db.run(
      "INSERT INTO activity (business_id, who, what, created_at) VALUES (?, ?, ?, ?)",
      business.id,
      name,
      `booked ${service.name} for ${formatIso(date, { weekday: "short", month: "short", day: "numeric" })}, ${formatMinutes(start)}`,
      Date.now(),
    );
    return staff;
  });

  if (!result) return { ok: false, slotTaken: true, error: "Sorry, that time was just taken. Please pick another." };

  const when = `${formatIso(date, { weekday: "long", month: "long", day: "numeric" })} at ${formatMinutes(start)}`;
  await sendEmail({
    to: email,
    subject: `You’re booked: ${service.name} at ${business.name}`,
    text: `Hi ${name.split(" ")[0]},\n\nYour appointment is confirmed.\n\n${service.name} with ${result.name}\n${when}\n${business.name}${business.address ? `, ${business.address}` : ""}\n\n${service.deposit ? `Deposit due: ${formatCurrency(service.deposit)}\n` : ""}Need to change it? Reply to this email.\n`,
  });

  return { ok: true, staffName: result.name, email };
}
