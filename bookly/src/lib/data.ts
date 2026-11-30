/**
 * Mock data for the dashboard and the booking widget.
 * Replace these with calls to your database or API.
 */

export const currentUser = {
  name: "Maya Brooks",
  email: "maya@lumastudio.com",
  business: "Luma Hair Studio",
  plan: "Studio",
};

export const stats = [
  { label: "Bookings this week", value: "128", change: 9.4 },
  { label: "Revenue this month", value: "$18,940", change: 12.1 },
  { label: "New clients", value: "23", change: 4.0 },
  { label: "No-show rate", value: "2.1%", change: -0.8, invertGood: true },
];

export const revenueByMonth = [
  { month: "Jan", value: 9800 },
  { month: "Feb", value: 10400 },
  { month: "Mar", value: 11900 },
  { month: "Apr", value: 11200 },
  { month: "May", value: 13100 },
  { month: "Jun", value: 14600 },
  { month: "Jul", value: 13800 },
  { month: "Aug", value: 15200 },
  { month: "Sep", value: 16100 },
  { month: "Oct", value: 15700 },
  { month: "Nov", value: 17400 },
  { month: "Dec", value: 18940 },
];

export const bookingSources = [
  { source: "Booking page", share: 54 },
  { source: "Instagram", share: 19 },
  { source: "Google Business", share: 14 },
  { source: "Phone & walk-in", share: 13 },
];

/* ─── Staff and services ──────────────────────────────────────────── */

export type StaffMember = { id: string; name: string; role: string };

export const staff: StaffMember[] = [
  { id: "s1", name: "Maya Brooks", role: "Owner, senior stylist" },
  { id: "s2", name: "Theo Grant", role: "Colorist" },
  { id: "s3", name: "Ines Moreau", role: "Stylist" },
];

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

export type Service = {
  id: string;
  name: string;
  category: "Cut & style" | "Color" | "Treatments";
  description: string;
  duration: number; // minutes
  price: number;
  color: ServiceColor;
  bookingsThisMonth: number;
  deposit?: number;
  active: boolean;
};

export const services: Service[] = [
  {
    id: "womens-cut",
    name: "Women’s cut & blow-dry",
    category: "Cut & style",
    description: "Consultation, wash, precision cut and a finished blow-dry.",
    duration: 60,
    price: 65,
    color: "coral",
    bookingsThisMonth: 86,
    active: true,
  },
  {
    id: "mens-cut",
    name: "Men’s cut",
    category: "Cut & style",
    description: "Scissor or clipper cut with a hot-towel finish.",
    duration: 30,
    price: 35,
    color: "sky",
    bookingsThisMonth: 64,
    active: true,
  },
  {
    id: "balayage",
    name: "Balayage",
    category: "Color",
    description: "Hand-painted highlights for a soft, natural grow-out.",
    duration: 180,
    price: 210,
    color: "amber",
    bookingsThisMonth: 21,
    deposit: 50,
    active: true,
  },
  {
    id: "root-touch-up",
    name: "Root touch-up",
    category: "Color",
    description: "Single-process color on regrowth up to 3 cm.",
    duration: 90,
    price: 85,
    color: "violet",
    bookingsThisMonth: 34,
    deposit: 20,
    active: true,
  },
  {
    id: "keratin",
    name: "Keratin smoothing",
    category: "Treatments",
    description: "Frizz-free, glossy results that last up to 12 weeks.",
    duration: 150,
    price: 180,
    color: "teal",
    bookingsThisMonth: 9,
    deposit: 40,
    active: true,
  },
  {
    id: "scalp-ritual",
    name: "Scalp ritual",
    category: "Treatments",
    description: "Exfoliating scalp massage and mask. Pairs with any cut.",
    duration: 45,
    price: 55,
    color: "teal",
    bookingsThisMonth: 0,
    active: false,
  },
];

export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/* ─── Calendar ─────────────────────────────────────────────────────── */

export type Appointment = {
  id: string;
  client: string;
  serviceId: string;
  staffId: string;
  day: number; // 0 = Monday … 6 = Sunday
  start: number; // hour of day, e.g. 9.5 = 9:30
  duration: number; // hours
};

/** Monday of the week the calendar opens on (YYYY-MM-DD). */
export const calendarStartDate = "2026-11-23";
export const openingHours = { start: 8, end: 19 };

export const appointments: Appointment[] = [
  { id: "a1", client: "Ana Silva", serviceId: "balayage", staffId: "s2", day: 0, start: 9, duration: 3 },
  { id: "a2", client: "Ben Ortiz", serviceId: "mens-cut", staffId: "s1", day: 0, start: 10, duration: 0.5 },
  { id: "a3", client: "Chloe Park", serviceId: "womens-cut", staffId: "s1", day: 0, start: 14, duration: 1 },
  { id: "a4", client: "Dana Whitfield", serviceId: "root-touch-up", staffId: "s3", day: 1, start: 11, duration: 1.5 },
  { id: "a5", client: "Eli Novak", serviceId: "mens-cut", staffId: "s1", day: 1, start: 16.5, duration: 0.5 },
  { id: "a6", client: "Farah Haddad", serviceId: "keratin", staffId: "s2", day: 2, start: 9.5, duration: 2.5 },
  { id: "a7", client: "Grace Lin", serviceId: "womens-cut", staffId: "s3", day: 2, start: 13, duration: 1 },
  { id: "a8", client: "Hugo Brandt", serviceId: "mens-cut", staffId: "s1", day: 3, start: 8.5, duration: 0.5 },
  { id: "a9", client: "Isla Murray", serviceId: "balayage", staffId: "s2", day: 3, start: 12, duration: 3 },
  { id: "a10", client: "Jade Moreno", serviceId: "womens-cut", staffId: "s1", day: 4, start: 10, duration: 1 },
  { id: "a11", client: "Kai Turner", serviceId: "root-touch-up", staffId: "s3", day: 4, start: 15, duration: 1.5 },
  { id: "a12", client: "Lena Fischer", serviceId: "womens-cut", staffId: "s1", day: 5, start: 9, duration: 1 },
  { id: "a13", client: "Mo Ahmed", serviceId: "mens-cut", staffId: "s3", day: 5, start: 11.5, duration: 0.5 },
];

export type ScheduleStatus = "Checked in" | "Confirmed" | "Deposit paid" | "Pending";

export const todaysSchedule: {
  time: string;
  client: string;
  service: string;
  staff: string;
  status: ScheduleStatus;
}[] = [
  { time: "9:00 AM", client: "Ana Silva", service: "Balayage", staff: "Theo", status: "Checked in" },
  { time: "10:00 AM", client: "Ben Ortiz", service: "Men’s cut", staff: "Maya", status: "Confirmed" },
  { time: "11:30 AM", client: "Priya Shah", service: "Root touch-up", staff: "Ines", status: "Confirmed" },
  { time: "2:00 PM", client: "Chloe Park", service: "Women’s cut & blow-dry", staff: "Maya", status: "Deposit paid" },
  { time: "4:30 PM", client: "Sam Okafor", service: "Men’s cut", staff: "Maya", status: "Pending" },
];

/* ─── Clients ──────────────────────────────────────────────────────── */

export type ClientStatus = "Regular" | "New" | "Lapsed";

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  favoriteService: string;
  status: ClientStatus;
  visits: number;
  spent: number;
  lastVisit: string;
};

export const clients: Client[] = [
  { id: "c1", name: "Ana Silva", email: "ana.silva@mail.com", phone: "(415) 555-0142", favoriteService: "Balayage", status: "Regular", visits: 14, spent: 2240, lastVisit: "2026-11-23" },
  { id: "c2", name: "Ben Ortiz", email: "ben.ortiz@mail.com", phone: "(415) 555-0119", favoriteService: "Men’s cut", status: "Regular", visits: 22, spent: 770, lastVisit: "2026-11-23" },
  { id: "c3", name: "Chloe Park", email: "chloe.p@mail.com", phone: "(415) 555-0187", favoriteService: "Women’s cut", status: "New", visits: 1, spent: 65, lastVisit: "2026-11-02" },
  { id: "c4", name: "Dana Whitfield", email: "dana.w@mail.com", phone: "(415) 555-0133", favoriteService: "Root touch-up", status: "Regular", visits: 9, spent: 765, lastVisit: "2026-10-28" },
  { id: "c5", name: "Eli Novak", email: "eli.novak@mail.com", phone: "(415) 555-0164", favoriteService: "Men’s cut", status: "Lapsed", visits: 4, spent: 140, lastVisit: "2026-06-14" },
  { id: "c6", name: "Farah Haddad", email: "farah.h@mail.com", phone: "(415) 555-0101", favoriteService: "Keratin", status: "Regular", visits: 6, spent: 1080, lastVisit: "2026-09-30" },
  { id: "c7", name: "Grace Lin", email: "grace.lin@mail.com", phone: "(415) 555-0175", favoriteService: "Women’s cut", status: "New", visits: 2, spent: 130, lastVisit: "2026-11-18" },
  { id: "c8", name: "Hugo Brandt", email: "hugo.b@mail.com", phone: "(415) 555-0158", favoriteService: "Men’s cut", status: "Regular", visits: 17, spent: 595, lastVisit: "2026-11-12" },
  { id: "c9", name: "Isla Murray", email: "isla.m@mail.com", phone: "(415) 555-0126", favoriteService: "Balayage", status: "Lapsed", visits: 3, spent: 630, lastVisit: "2026-04-09" },
  { id: "c10", name: "Jade Moreno", email: "jade.m@mail.com", phone: "(415) 555-0193", favoriteService: "Women’s cut", status: "Regular", visits: 11, spent: 715, lastVisit: "2026-11-20" },
];

export const recentActivity = [
  { who: "Chloe Park", what: "booked Women’s cut & blow-dry for Mon 2:00 PM", when: "4 min ago" },
  { who: "Isla Murray", what: "paid a $50 deposit for Balayage", when: "38 min ago" },
  { who: "Eli Novak", what: "rescheduled to Tue 4:30 PM", when: "2 hours ago" },
  { who: "Grace Lin", what: "left a 5-star review", when: "Yesterday" },
  { who: "Kai Turner", what: "joined the waitlist for Friday", when: "Yesterday" },
];

export const invoices = [
  { id: "INV-2048", date: "2026-11-01", amount: 24, status: "Paid" },
  { id: "INV-1931", date: "2026-10-01", amount: 24, status: "Paid" },
  { id: "INV-1820", date: "2026-09-01", amount: 24, status: "Paid" },
  { id: "INV-1712", date: "2026-08-01", amount: 24, status: "Paid" },
];
