/**
 * Shared types and display helpers. Safe to import from client and server code.
 * Data itself lives in the SQLite database; see `src/lib/server/`.
 */

/** Tailwind classes per color key, so the data itself stays free of class names. */
export const serviceColors = {
  coral: "bg-brand-soft text-brand border-brand/30",
  amber:
    "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30",
  teal: "bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-400/15 dark:text-teal-200 dark:border-teal-400/30",
  violet:
    "bg-violet-100 text-violet-900 border-violet-300 dark:bg-violet-400/15 dark:text-violet-200 dark:border-violet-400/30",
  sky: "bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-400/15 dark:text-sky-200 dark:border-sky-400/30",
} as const;

export type ServiceColor = keyof typeof serviceColors;
export const serviceColorKeys = Object.keys(serviceColors) as ServiceColor[];

export type StaffMember = { id: string; name: string; role: string };

export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  duration: number; // minutes
  price: number;
  deposit: number | null;
  color: ServiceColor;
  active: boolean;
  bookingsThisMonth: number;
};

export type AppointmentStatus = "confirmed" | "checked_in" | "completed" | "no_show" | "cancelled";

export const statusLabels: Record<AppointmentStatus, string> = {
  confirmed: "Confirmed",
  checked_in: "Checked in",
  completed: "Completed",
  no_show: "No-show",
  cancelled: "Cancelled",
};

export type Appointment = {
  id: string;
  clientId: string;
  client: string;
  clientEmail: string;
  serviceId: string | null;
  serviceName: string;
  staffId: string | null;
  date: string; // YYYY-MM-DD
  start: number; // minutes after midnight
  duration: number; // minutes
  price: number;
  deposit: number | null;
  status: AppointmentStatus;
  source: string;
};

export type ClientStatus = "Regular" | "New" | "Lapsed";

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  favoriteService: string;
  status: ClientStatus;
  visits: number;
  spent: number;
  lastVisit: string | null;
};

export type BusinessHours = { open: number; close: number; closedDays: number[] };

export const bookingSourceOptions = ["Booking page", "Instagram", "Google Business", "Phone & walk-in"];

export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}
