/**
 * Small date helpers that work on plain `YYYY-MM-DD` strings so the same code runs
 * on the server and in the browser without time-zone surprises.
 */

const DAY = 86_400_000;

export function toIso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Today in the local time of whoever runs this (server or browser). */
export function todayIso() {
  return toIso(new Date());
}

/** Minutes past midnight right now, local time. */
export function nowMinutes() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

export function isValidIso(iso: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

export function isoToUtc(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function utcToIso(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number) {
  return utcToIso(isoToUtc(iso) + days * DAY);
}

/** 0 = Sunday … 6 = Saturday */
export function weekdayOf(iso: string) {
  return new Date(isoToUtc(iso)).getUTCDay();
}

/** Monday of the week containing `iso`. */
export function mondayOf(iso: string) {
  return addDays(iso, -((weekdayOf(iso) + 6) % 7));
}

export function daysBetween(a: string, b: string) {
  return Math.round((isoToUtc(b) - isoToUtc(a)) / DAY);
}

export function formatIso(iso: string, options: Intl.DateTimeFormatOptions) {
  return new Date(isoToUtc(iso)).toLocaleDateString("en-US", { timeZone: "UTC", ...options });
}

/** 570 → "9:30 AM" */
export function formatMinutes(min: number, { compact = false } = {}) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const suffix = h >= 12 && h < 24 ? "PM" : "AM";
  const hour = ((h + 11) % 12) + 1;
  if (compact && m === 0) return `${hour} ${suffix}`;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "09:30" → 570 */
export function parseTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h > 23 || m > 59) return null;
  return h * 60 + m;
}

/** 570 → "09:30" (for `<input type="time">`) */
export function minutesToInput(min: number) {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

export function relativeTime(ms: number, now = Date.now()) {
  const diff = Math.max(0, now - ms);
  const min = Math.floor(diff / 60_000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.floor(h / 24);
  if (d === 1) return "Yesterday";
  if (d < 30) return `${d} days ago`;
  return new Date(ms).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
