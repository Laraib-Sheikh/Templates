import "server-only";
import type { Appointment, Client, ClientStatus, Service, ServiceColor, StaffMember } from "@/lib/data";
import { addDays, daysBetween, mondayOf, nowMinutes, todayIso } from "@/lib/dates";
import { mapBusiness, type Business, type BusinessRow } from "./auth";
import { getDb } from "./db";

/**
 * Read queries. Every function takes the business id from `requireBusiness()`,
 * never from user input, so one account can't read another's data.
 * (Aliases are double-quoted because Postgres lowercases unquoted names.)
 */

const ACTIVE = "status != 'cancelled'";
const VISITED = "status IN ('completed', 'checked_in')";

function monthBounds(today = todayIso()) {
  const start = `${today.slice(0, 7)}-01`;
  const [y, m] = today.split("-").map(Number);
  const next = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, "0")}-01`;
  const prev = m === 1 ? `${y - 1}-12-01` : `${y}-${String(m - 1).padStart(2, "0")}-01`;
  return { start, next, prev };
}

/* ─── Staff & services ────────────────────────────────────────────── */

export async function getStaff(businessId: string): Promise<StaffMember[]> {
  return (await getDb()).all<StaffMember>(
    "SELECT id, name, role FROM staff WHERE business_id = ? AND active = 1 ORDER BY seq",
    businessId,
  );
}

type ServiceRow = Omit<Service, "active" | "color"> & { active: number; color: string };

export async function getServices(businessId: string, { activeOnly = false } = {}): Promise<Service[]> {
  const { start, next } = monthBounds();
  const rows = await (await getDb()).all<ServiceRow>(
    `SELECT s.id, s.name, s.category, s.description, s.duration, s.price, s.deposit, s.color, s.active,
       (SELECT COUNT(*) FROM appointments a
        WHERE a.service_id = s.id AND a.date >= ? AND a.date < ? AND a.${ACTIVE}) AS "bookingsThisMonth"
     FROM services s WHERE s.business_id = ? ${activeOnly ? "AND s.active = 1" : ""}
     ORDER BY s.seq`,
    start,
    next,
    businessId,
  );
  return rows.map((row) => ({ ...row, active: !!row.active, color: row.color as ServiceColor }));
}

/* ─── Appointments ────────────────────────────────────────────────── */

const APPOINTMENT_SELECT = `
  SELECT a.id, a.client_id AS "clientId", c.name AS client, c.email AS "clientEmail",
         a.service_id AS "serviceId", a.service_name AS "serviceName", a.staff_id AS "staffId",
         a.date, a.start_min AS start, a.duration, a.price, a.deposit, a.status, a.source
  FROM appointments a JOIN clients c ON c.id = a.client_id`;

export async function getAppointments(businessId: string, from: string, toExclusive: string) {
  return (await getDb()).all<Appointment>(
    `${APPOINTMENT_SELECT} WHERE a.business_id = ? AND a.date >= ? AND a.date < ? ORDER BY a.date, a.start_min`,
    businessId,
    from,
    toExclusive,
  );
}

export async function getAppointment(businessId: string, id: string) {
  return (await getDb()).one<Appointment>(`${APPOINTMENT_SELECT} WHERE a.business_id = ? AND a.id = ?`, businessId, id);
}

/* ─── Clients ─────────────────────────────────────────────────────── */

export async function getClients(businessId: string): Promise<Client[]> {
  const today = todayIso();
  const rows = await (await getDb()).all<
    Omit<Client, "status" | "favoriteService"> & { createdAt: string; favoriteService: string | null }
  >(
    `WITH stats AS (
       SELECT client_id,
              COUNT(*) FILTER (WHERE ${VISITED}) AS visits,
              COALESCE(SUM(price) FILTER (WHERE ${VISITED}), 0) AS spent,
              MAX(date) FILTER (WHERE ${VISITED}) AS last_visit
       FROM appointments WHERE business_id = ? GROUP BY client_id
     ),
     fav AS (
       SELECT DISTINCT ON (client_id) client_id, service_name
       FROM appointments WHERE business_id = ? AND ${ACTIVE}
       GROUP BY client_id, service_name ORDER BY client_id, COUNT(*) DESC
     )
     SELECT c.id, c.name, c.email, c.phone, c.notes, c.created_at AS "createdAt",
            COALESCE(s.visits, 0) AS visits, COALESCE(s.spent, 0) AS spent,
            s.last_visit AS "lastVisit", f.service_name AS "favoriteService"
     FROM clients c
     LEFT JOIN stats s ON s.client_id = c.id
     LEFT JOIN fav f ON f.client_id = c.id
     WHERE c.business_id = ? ORDER BY lower(c.name)`,
    businessId,
    businessId,
    businessId,
  );

  return rows.map(({ createdAt, ...c }) => {
    let status: ClientStatus = "Regular";
    if (daysBetween(createdAt, today) <= 30) status = "New";
    else if (!c.lastVisit || daysBetween(c.lastVisit, today) > 90) status = "Lapsed";
    return { ...c, favoriteService: c.favoriteService ?? "—", status };
  });
}

export async function getClientOptions(businessId: string) {
  return (await getDb()).all<{ id: string; name: string; email: string }>(
    "SELECT id, name, email FROM clients WHERE business_id = ? ORDER BY lower(name)",
    businessId,
  );
}

/* ─── Overview ────────────────────────────────────────────────────── */

function pctChange(current: number, previous: number) {
  if (!previous) return current ? 100 : 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export async function getOverview(businessId: string) {
  const db = await getDb();
  const today = todayIso();
  const tomorrow = addDays(today, 1);
  const monday = mondayOf(today);
  const { start: monthStart, next: nextMonth, prev: prevMonth } = monthBounds(today);
  // Compare month-to-date with the same number of days last month.
  const prevSameDay = addDays(prevMonth, Number(today.slice(8, 10)));
  const year = today.slice(0, 4);

  const [totals, clientTotals, byMonth, sourceRows, todays, staff, recentActivity] = await Promise.all([
    db.one<Record<string, number>>(
      `SELECT
         COUNT(*) FILTER (WHERE date >= ? AND date < ? AND ${ACTIVE}) AS "weekNow",
         COUNT(*) FILTER (WHERE date >= ? AND date < ? AND ${ACTIVE}) AS "weekPrev",
         COALESCE(SUM(price) FILTER (WHERE date >= ? AND date < ? AND ${VISITED}), 0) AS "revNow",
         COALESCE(SUM(price) FILTER (WHERE date >= ? AND date < ? AND ${VISITED}), 0) AS "revPrev",
         COUNT(*) FILTER (WHERE date >= ? AND date < ? AND status = 'no_show') AS "nsNow",
         COUNT(*) FILTER (WHERE date >= ? AND date < ? AND status IN ('completed','checked_in','no_show')) AS "attNow",
         COUNT(*) FILTER (WHERE date >= ? AND date < ? AND status = 'no_show') AS "nsPrev",
         COUNT(*) FILTER (WHERE date >= ? AND date < ? AND status IN ('completed','checked_in','no_show')) AS "attPrev"
       FROM appointments WHERE business_id = ?`,
      monday, addDays(monday, 7),
      addDays(monday, -7), monday,
      monthStart, tomorrow,
      prevMonth, prevSameDay,
      monthStart, tomorrow,
      monthStart, tomorrow,
      prevMonth, prevSameDay,
      prevMonth, prevSameDay,
      businessId,
    ),
    db.one<{ newNow: number; newPrev: number }>(
      `SELECT COUNT(*) FILTER (WHERE created_at >= ? AND created_at < ?) AS "newNow",
              COUNT(*) FILTER (WHERE created_at >= ? AND created_at < ?) AS "newPrev"
       FROM clients WHERE business_id = ?`,
      monthStart, tomorrow, prevMonth, prevSameDay, businessId,
    ),
    db.all<{ m: number; value: number }>(
      `SELECT CAST(substr(date, 6, 2) AS INTEGER) AS m, SUM(price) AS value FROM appointments
       WHERE business_id = ? AND date >= ? AND date < ? AND ${VISITED} GROUP BY m`,
      businessId, `${year}-01-01`, tomorrow,
    ),
    db.all<{ source: string; n: number }>(
      `SELECT source, COUNT(*) AS n FROM appointments WHERE business_id = ? AND date >= ? AND date < ? AND ${ACTIVE}
       GROUP BY source ORDER BY n DESC`,
      businessId, monthStart, nextMonth,
    ),
    getAppointments(businessId, today, tomorrow),
    getStaff(businessId),
    db.all<{ who: string; what: string; at: number }>(
      "SELECT who, what, created_at AS at FROM activity WHERE business_id = ? ORDER BY created_at DESC LIMIT 6",
      businessId,
    ),
  ]);

  const t = totals ?? {};
  const rate = (ns: number, att: number) => (att ? Math.round((ns / att) * 1000) / 10 : 0);
  const nsNow = rate(t.nsNow, t.attNow);
  const nsPrev = rate(t.nsPrev, t.attPrev);
  const newNow = clientTotals?.newNow ?? 0;
  const newPrev = clientTotals?.newPrev ?? 0;

  const stats = [
    { label: "Bookings this week", value: t.weekNow.toLocaleString(), change: pctChange(t.weekNow, t.weekPrev) },
    { label: "Revenue this month", value: `$${Math.round(t.revNow).toLocaleString()}`, change: pctChange(t.revNow, t.revPrev) },
    { label: "New clients this month", value: newNow.toLocaleString(), change: pctChange(newNow, newPrev) },
    { label: "No-show rate", value: `${nsNow}%`, change: Math.round((nsNow - nsPrev) * 10) / 10, invertGood: true, points: true },
  ];

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonth = Number(today.slice(5, 7));
  const revenueByMonth = monthNames.slice(0, Math.max(currentMonth, 2)).map((month, i) => ({
    month,
    value: Math.round(byMonth.find((r) => r.m === i + 1)?.value ?? 0),
  }));

  const sourceTotal = sourceRows.reduce((sum, r) => sum + r.n, 0);
  const bookingSources = sourceRows.map((r) => ({
    source: r.source,
    share: sourceTotal ? Math.round((r.n / sourceTotal) * 100) : 0,
  }));

  const staffNames = new Map(staff.map((s) => [s.id, s.name]));
  return {
    today,
    nowMinutes: nowMinutes(),
    stats,
    revenueByMonth,
    year,
    bookingSources,
    todaysSchedule: todays
      .filter((a) => a.status !== "cancelled")
      .map((a) => ({ ...a, staffName: a.staffId ? staffNames.get(a.staffId) ?? "" : "" })),
    recentActivity,
  };
}

/* ─── Billing ─────────────────────────────────────────────────────── */

export async function getInvoices(businessId: string) {
  return (await getDb()).all<{ id: string; date: string; description: string; amount: number; status: string }>(
    "SELECT id, date, description, amount, status FROM invoices WHERE business_id = ? ORDER BY date DESC, seq DESC",
    businessId,
  );
}

export async function getUsage(businessId: string) {
  const { start, next } = monthBounds();
  const row = await (await getDb()).one<{ staff: number; bookings: number }>(
    `SELECT (SELECT COUNT(*) FROM staff WHERE business_id = ? AND active = 1) AS staff,
            (SELECT COUNT(*) FROM appointments WHERE business_id = ? AND date >= ? AND date < ? AND ${ACTIVE}) AS bookings`,
    businessId, businessId, start, next,
  );
  return row ?? { staff: 0, bookings: 0 };
}

/* ─── Public booking page ─────────────────────────────────────────── */

export async function getBusinessBySlug(slug: string): Promise<Business | null> {
  const row = await (await getDb()).one<BusinessRow>("SELECT * FROM businesses WHERE slug = ?", slug);
  return row ? mapBusiness(row) : null;
}
