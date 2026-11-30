import "server-only";
import { plans } from "@/config/site";
import { nowMinutes, todayIso, weekdayOf } from "@/lib/dates";
import type { Business } from "./auth";
import { getDb, type Db } from "./db";

export const SLOT_STEP = 30; // minutes between bookable start times

/** Whether the business is open for the whole of [start, start + duration) on `date`. */
export function withinHours(business: Business, date: string, start: number, duration: number) {
  if (business.closedDays.includes(weekdayOf(date))) return false;
  return start >= business.openHour * 60 && start + duration <= business.closeHour * 60;
}

type DayData = {
  staff: { id: string; name: string }[];
  booked: { id: string; staffId: string; start: number; duration: number }[];
};

/** Active staff and their (non-cancelled) appointments for one day, in two queries. */
async function loadDay(db: Db, businessId: string, date: string): Promise<DayData> {
  const [staff, booked] = await Promise.all([
    db.all<{ id: string; name: string }>("SELECT id, name FROM staff WHERE business_id = ? AND active = 1 ORDER BY seq", businessId),
    db.all<DayData["booked"][number]>(
      `SELECT id, staff_id AS "staffId", start_min AS start, duration FROM appointments
       WHERE business_id = ? AND date = ? AND status != 'cancelled' AND staff_id IS NOT NULL`,
      businessId,
      date,
    ),
  ]);
  return { staff, booked };
}

/** Staff free for [start, start + duration), least busy that day first. */
function freeIn(day: DayData, start: number, duration: number, excludeId = "") {
  const load = (id: string) => day.booked.filter((b) => b.staffId === id).length;
  return day.staff
    .filter(
      (s) =>
        !day.booked.some(
          (b) => b.staffId === s.id && b.id !== excludeId && b.start < start + duration && start < b.start + b.duration,
        ),
    )
    .sort((a, b) => load(a.id) - load(b.id));
}

export async function freeStaff(
  businessId: string,
  date: string,
  start: number,
  duration: number,
  { excludeAppointmentId = "", db }: { excludeAppointmentId?: string; db?: Db } = {},
) {
  const day = await loadDay(db ?? (await getDb()), businessId, date);
  return freeIn(day, start, duration, excludeAppointmentId);
}

/** All start times for a service on a day, each marked available or not. */
export async function daySlots(business: Business, date: string, duration: number) {
  if (business.closedDays.includes(weekdayOf(date))) return [];
  const today = todayIso();
  if (date < today) return [];
  const earliest = date === today ? nowMinutes() + 30 : 0; // no bookings starting within 30 min

  const day = await loadDay(await getDb(), business.id, date);
  const slots: { start: number; available: boolean }[] = [];
  for (let t = business.openHour * 60; t + duration <= business.closeHour * 60; t += SLOT_STEP) {
    slots.push({ start: t, available: t >= earliest && freeIn(day, t, duration).length > 0 });
  }
  return slots;
}

/** Monthly booking allowance for the business's plan. */
export async function bookingLimitReached(business: Business, date: string, db?: Db) {
  const limit = plans.find((p) => p.id === business.plan)?.limits.bookingsPerMonth ?? Infinity;
  if (!Number.isFinite(limit)) return false;
  const row = await (db ?? (await getDb())).one<{ n: number }>(
    "SELECT COUNT(*) AS n FROM appointments WHERE business_id = ? AND substr(date, 1, 7) = ? AND status != 'cancelled'",
    business.id,
    date.slice(0, 7),
  );
  return (row?.n ?? 0) >= limit;
}
