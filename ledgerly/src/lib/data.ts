/**
 * Mock data for the dashboard. Replace these with calls to your database or API.
 * All amounts are in USD.
 */

export const currentUser = {
  name: "Alex Morgan",
  email: "alex@example.com",
  business: "Morgan Studio",
  plan: "Pro",
};

/* ─── Overview ─────────────────────────────────────────────────── */

export const kpis = [
  { label: "Revenue", value: 24860, change: 12.4, note: "November, paid invoices" },
  { label: "Outstanding", value: 11360, change: -8.3, note: "5 open invoices", invertGood: true },
  { label: "Expenses", value: 6318, change: -4.2, note: "November, all categories", invertGood: true },
  { label: "Net profit", value: 18542, change: 18.1, note: "74.6% margin" },
];

/** Monthly income and expenses for the cash-flow chart. */
export const cashflow = [
  { month: "Jan", income: 14200, expenses: 5100 },
  { month: "Feb", income: 15800, expenses: 4800 },
  { month: "Mar", income: 13900, expenses: 6200 },
  { month: "Apr", income: 17400, expenses: 5600 },
  { month: "May", income: 19100, expenses: 5900 },
  { month: "Jun", income: 18300, expenses: 7400 },
  { month: "Jul", income: 20600, expenses: 6100 },
  { month: "Aug", income: 19800, expenses: 5800 },
  { month: "Sep", income: 21700, expenses: 6900 },
  { month: "Oct", income: 22100, expenses: 6600 },
  { month: "Nov", income: 24860, expenses: 6318 },
  { month: "Dec", income: 23400, expenses: 6000 },
];

export const recentActivity = [
  { what: "Payment received from Harbor & Co.", detail: "INV-0418", amount: 3200, kind: "in" as const, when: "12 min ago" },
  { what: "Receipt scanned: Figma", detail: "Software", amount: 45, kind: "out" as const, when: "1 hour ago" },
  { what: "Invoice sent to Brightside Bakery", detail: "INV-0423", amount: 1450, kind: "sent" as const, when: "3 hours ago" },
  { what: "Reminder sent to Northwind Legal", detail: "INV-0409 · 9 days overdue", amount: 2800, kind: "sent" as const, when: "Yesterday" },
  { what: "Payment received from Atlas Fitness", detail: "INV-0415", amount: 1980, kind: "in" as const, when: "Yesterday" },
];

/* ─── Invoices ─────────────────────────────────────────────────── */

export type InvoiceStatus = "Paid" | "Pending" | "Overdue";

export type Invoice = {
  id: string;
  client: string;
  project: string;
  issued: string; // ISO date
  due: string; // ISO date
  amount: number;
  status: InvoiceStatus;
};

export const invoices: Invoice[] = [
  { id: "INV-0424", client: "Lumen Architects", project: "Brand guidelines", issued: "2026-11-25", due: "2026-12-25", amount: 4200, status: "Pending" },
  { id: "INV-0423", client: "Brightside Bakery", project: "Menu redesign", issued: "2026-11-24", due: "2026-12-08", amount: 1450, status: "Pending" },
  { id: "INV-0422", client: "Harbor & Co.", project: "Website retainer · Dec", issued: "2026-11-20", due: "2026-12-04", amount: 1800, status: "Pending" },
  { id: "INV-0421", client: "Atlas Fitness", project: "App onboarding screens", issued: "2026-11-18", due: "2026-12-02", amount: 2640, status: "Paid" },
  { id: "INV-0418", client: "Harbor & Co.", project: "Website retainer · Nov", issued: "2026-11-01", due: "2026-11-15", amount: 3200, status: "Paid" },
  { id: "INV-0417", client: "Greenleaf Market", project: "Packaging labels", issued: "2026-10-30", due: "2026-11-13", amount: 1110, status: "Overdue" },
  { id: "INV-0415", client: "Atlas Fitness", project: "Landing page", issued: "2026-10-28", due: "2026-11-27", amount: 1980, status: "Paid" },
  { id: "INV-0412", client: "Sundial Coffee", project: "Social media kit", issued: "2026-10-20", due: "2026-11-03", amount: 960, status: "Paid" },
  { id: "INV-0409", client: "Northwind Legal", project: "Pitch deck", issued: "2026-10-15", due: "2026-11-18", amount: 2800, status: "Overdue" },
  { id: "INV-0406", client: "Lumen Architects", project: "Logo refresh", issued: "2026-10-05", due: "2026-10-19", amount: 3600, status: "Paid" },
  { id: "INV-0403", client: "Brightside Bakery", project: "Signage", issued: "2026-09-28", due: "2026-10-12", amount: 720, status: "Paid" },
  { id: "INV-0401", client: "Sundial Coffee", project: "Loyalty card", issued: "2026-09-22", due: "2026-10-06", amount: 540, status: "Paid" },
];

/* ─── Expenses ─────────────────────────────────────────────────── */

export type ExpenseCategory =
  | "Software"
  | "Office & rent"
  | "Travel"
  | "Equipment"
  | "Meals"
  | "Marketing";

/** Bar color per category (Tailwind classes, work in light and dark mode). */
export const categoryColors: Record<ExpenseCategory, string> = {
  Software: "bg-brand",
  "Office & rent": "bg-teal-400",
  Travel: "bg-accent",
  Equipment: "bg-amber-400",
  Meals: "bg-rose-400",
  Marketing: "bg-sky-500",
};

export const expenseBudgets: { category: ExpenseCategory; spent: number; budget: number }[] = [
  { category: "Office & rent", spent: 2150, budget: 2200 },
  { category: "Software", spent: 1284, budget: 1200 },
  { category: "Travel", spent: 1062, budget: 1500 },
  { category: "Equipment", spent: 899, budget: 1000 },
  { category: "Marketing", spent: 560, budget: 800 },
  { category: "Meals", spent: 363, budget: 400 },
];

export type Expense = {
  id: string;
  date: string; // ISO date
  merchant: string;
  category: ExpenseCategory;
  amount: number;
  method: string;
  receipt: boolean;
};

export const expenses: Expense[] = [
  { id: "e1", date: "2026-11-26", merchant: "Figma", category: "Software", amount: 45, method: "Visa ·· 4242", receipt: true },
  { id: "e2", date: "2026-11-25", merchant: "Shared Studio Space", category: "Office & rent", amount: 1650, method: "Bank transfer", receipt: true },
  { id: "e3", date: "2026-11-24", merchant: "Rail Connect", category: "Travel", amount: 184.6, method: "Visa ·· 4242", receipt: true },
  { id: "e4", date: "2026-11-22", merchant: "Corner Bistro", category: "Meals", amount: 62.4, method: "Mastercard ·· 8810", receipt: false },
  { id: "e5", date: "2026-11-20", merchant: "Pixel Camera Supply", category: "Equipment", amount: 899, method: "Visa ·· 4242", receipt: true },
  { id: "e6", date: "2026-11-18", merchant: "Adwave", category: "Marketing", amount: 320, method: "Visa ·· 4242", receipt: true },
  { id: "e7", date: "2026-11-15", merchant: "Cloud Storage Pro", category: "Software", amount: 19.99, method: "Visa ·· 4242", receipt: true },
  { id: "e8", date: "2026-11-12", merchant: "Skyline Hotels", category: "Travel", amount: 612, method: "Mastercard ·· 8810", receipt: true },
  { id: "e9", date: "2026-11-09", merchant: "Fiber Internet Co.", category: "Office & rent", amount: 500, method: "Direct debit", receipt: true },
  { id: "e10", date: "2026-11-05", merchant: "Print Hub", category: "Marketing", amount: 240, method: "Visa ·· 4242", receipt: false },
];

/* ─── Clients ──────────────────────────────────────────────────── */

export type Client = {
  id: string;
  name: string;
  contact: string;
  email: string;
  billed: number; // lifetime
  outstanding: number;
  lastInvoice: string; // ISO date
};

export const clients: Client[] = [
  { id: "cl1", name: "Lumen Architects", contact: "Rosa Lindgren", email: "rosa@lumen.example", billed: 18400, outstanding: 4200, lastInvoice: "2026-11-25" },
  { id: "cl2", name: "Harbor & Co.", contact: "Sam Ortiz", email: "sam@harbor.example", billed: 38400, outstanding: 1800, lastInvoice: "2026-11-20" },
  { id: "cl3", name: "Atlas Fitness", contact: "Jamal Wright", email: "jamal@atlas.example", billed: 9620, outstanding: 0, lastInvoice: "2026-11-18" },
  { id: "cl4", name: "Brightside Bakery", contact: "Ellie Chen", email: "ellie@brightside.example", billed: 4310, outstanding: 1450, lastInvoice: "2026-11-24" },
  { id: "cl5", name: "Northwind Legal", contact: "Peter Hall", email: "peter@northwind.example", billed: 7200, outstanding: 2800, lastInvoice: "2026-10-15" },
  { id: "cl6", name: "Greenleaf Market", contact: "Nadia Haddad", email: "nadia@greenleaf.example", billed: 3330, outstanding: 1110, lastInvoice: "2026-10-30" },
  { id: "cl7", name: "Sundial Coffee", contact: "Luis Romero", email: "luis@sundial.example", billed: 2940, outstanding: 0, lastInvoice: "2026-10-20" },
];

/* ─── Billing (your Ledgerly subscription) ─────────────────────── */

export const subscriptionInvoices = [
  { id: "LGR-1048", date: "2026-11-01", amount: 19, status: "Paid" },
  { id: "LGR-1036", date: "2026-10-01", amount: 19, status: "Paid" },
  { id: "LGR-1024", date: "2026-09-01", amount: 19, status: "Paid" },
  { id: "LGR-1012", date: "2026-08-01", amount: 19, status: "Paid" },
];
