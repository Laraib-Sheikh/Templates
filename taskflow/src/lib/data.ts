/**
 * Mock data for the dashboard. Replace these with calls to your database or API.
 */

export const currentUser = {
  name: "Maya Okafor",
  email: "maya@example.com",
  role: "Product Lead",
  plan: "Team",
};

/* ─── Team ─────────────────────────────────────────────────────── */

export type Presence = "Online" | "Away" | "Offline";

export type Member = {
  id: string;
  name: string;
  role: string;
  email: string;
  location: string;
  timezone: string; // shown as a UTC offset label
  presence: Presence;
  openTasks: number;
  color: string; // avatar background (Tailwind class)
};

export const members: Member[] = [
  { id: "m1", name: "Maya Okafor", role: "Product Lead", email: "maya@example.com", location: "Lagos", timezone: "UTC+1", presence: "Online", openTasks: 6, color: "bg-violet-500" },
  { id: "m2", name: "Tomás Herrera", role: "Frontend Engineer", email: "tomas@example.com", location: "Buenos Aires", timezone: "UTC−3", presence: "Online", openTasks: 9, color: "bg-pink-500" },
  { id: "m3", name: "Hana Sato", role: "Product Designer", email: "hana@example.com", location: "Tokyo", timezone: "UTC+9", presence: "Away", openTasks: 4, color: "bg-amber-500" },
  { id: "m4", name: "Lukas Berg", role: "Backend Engineer", email: "lukas@example.com", location: "Berlin", timezone: "UTC+1", presence: "Online", openTasks: 7, color: "bg-emerald-500" },
  { id: "m5", name: "Priya Nair", role: "QA Engineer", email: "priya@example.com", location: "Bengaluru", timezone: "UTC+5:30", presence: "Offline", openTasks: 3, color: "bg-sky-500" },
  { id: "m6", name: "Jordan Blake", role: "Marketing Manager", email: "jordan@example.com", location: "Toronto", timezone: "UTC−5", presence: "Away", openTasks: 5, color: "bg-fuchsia-500" },
  { id: "m7", name: "Amara Diallo", role: "Data Analyst", email: "amara@example.com", location: "Dakar", timezone: "UTC+0", presence: "Online", openTasks: 2, color: "bg-teal-500" },
  { id: "m8", name: "Ethan Clarke", role: "Mobile Engineer", email: "ethan@example.com", location: "Sydney", timezone: "UTC+11", presence: "Offline", openTasks: 8, color: "bg-orange-500" },
];

export function getMember(id: string) {
  return members.find((m) => m.id === id) ?? members[0];
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

/* ─── Overview ─────────────────────────────────────────────────── */

export const stats = [
  { label: "Tasks completed", value: "128", change: 14.2, period: "this week" },
  { label: "Open tasks", value: "46", change: -6.5, period: "vs last week", invertGood: true },
  { label: "On-time delivery", value: "92%", change: 3.1, period: "vs last month" },
  { label: "Active projects", value: "7", change: 0, period: "2 due this month" },
];

/** Tasks created vs completed per week, most recent last. */
export const throughput = [
  { week: "Oct 5", created: 84, completed: 71 },
  { week: "Oct 12", created: 92, completed: 88 },
  { week: "Oct 19", created: 77, completed: 90 },
  { week: "Oct 26", created: 103, completed: 94 },
  { week: "Nov 2", created: 96, completed: 101 },
  { week: "Nov 9", created: 88, completed: 109 },
  { week: "Nov 16", created: 110, completed: 112 },
  { week: "Nov 23", created: 101, completed: 128 },
];

export const upcoming = [
  { task: "Ship onboarding checklist", project: "Onboarding 2.0", due: "Today", priority: "High" as const },
  { task: "Review billing copy", project: "Pricing refresh", due: "Tomorrow", priority: "Medium" as const },
  { task: "Push notifications QA pass", project: "Mobile app v3", due: "Dec 1", priority: "High" as const },
  { task: "Customer interview synthesis", project: "Research sprint", due: "Dec 3", priority: "Low" as const },
];

export const recentActivity = [
  { who: "Tomás Herrera", what: "moved “Keyboard shortcuts” to Review", when: "4 min ago" },
  { who: "Hana Sato", what: "shared 6 new screens in Onboarding 2.0", when: "38 min ago" },
  { who: "Lukas Berg", what: "completed “Rate-limit public API”", when: "2 hours ago" },
  { who: "Priya Nair", what: "posted the async standup for QA", when: "5 hours ago" },
  { who: "Jordan Blake", what: "created the project Launch week", when: "Yesterday" },
];

/* ─── Projects ─────────────────────────────────────────────────── */

export type ProjectStatus = "On track" | "At risk" | "Off track" | "Completed";

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  due: string; // ISO date
  done: number;
  total: number;
  memberIds: string[];
  color: string; // accent stripe (Tailwind class)
};

export const projects: Project[] = [
  { id: "p1", name: "Onboarding 2.0", description: "Redesign the first-run experience with a guided checklist and sample project.", status: "On track", due: "2026-12-12", done: 34, total: 48, memberIds: ["m1", "m2", "m3", "m5"], color: "bg-violet-500" },
  { id: "p2", name: "Mobile app v3", description: "Offline mode, push notifications and a faster board view on iOS and Android.", status: "At risk", due: "2026-12-05", done: 51, total: 80, memberIds: ["m8", "m4", "m5"], color: "bg-pink-500" },
  { id: "p3", name: "Pricing refresh", description: "New per-seat plans, an updated pricing page and in-app upgrade prompts.", status: "On track", due: "2026-12-19", done: 12, total: 22, memberIds: ["m6", "m1", "m7"], color: "bg-amber-500" },
  { id: "p4", name: "Public API", description: "REST endpoints, API keys and webhooks so customers can automate their boards.", status: "Off track", due: "2026-11-30", done: 18, total: 41, memberIds: ["m4", "m2"], color: "bg-emerald-500" },
  { id: "p5", name: "Research sprint", description: "Twelve interviews with remote team leads about async rituals and handoffs.", status: "On track", due: "2027-01-09", done: 5, total: 14, memberIds: ["m3", "m7", "m1"], color: "bg-sky-500" },
  { id: "p6", name: "Launch week", description: "Five days of launches: changelog, livestream, blog posts and a Product Hunt day.", status: "Completed", due: "2026-11-14", done: 26, total: 26, memberIds: ["m6", "m1", "m3", "m2", "m7"], color: "bg-fuchsia-500" },
];

/* ─── Board ────────────────────────────────────────────────────── */

export const columns = [
  { id: "todo", title: "To do" },
  { id: "in-progress", title: "In progress" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
] as const;

export type ColumnId = (typeof columns)[number]["id"];
export type Priority = "High" | "Medium" | "Low";

export type Task = {
  id: string;
  title: string;
  project: string;
  assigneeId: string;
  priority: Priority;
  due: string;
  column: ColumnId;
  comments: number;
};

export const tasks: Task[] = [
  { id: "TF-142", title: "Draft welcome email sequence", project: "Onboarding 2.0", assigneeId: "m6", priority: "Medium", due: "Dec 2", column: "todo", comments: 2 },
  { id: "TF-151", title: "Empty states for the board view", project: "Onboarding 2.0", assigneeId: "m3", priority: "Low", due: "Dec 4", column: "todo", comments: 0 },
  { id: "TF-155", title: "Webhook retry with backoff", project: "Public API", assigneeId: "m4", priority: "High", due: "Nov 30", column: "todo", comments: 5 },
  { id: "TF-138", title: "Sample project generator", project: "Onboarding 2.0", assigneeId: "m2", priority: "High", due: "Nov 29", column: "in-progress", comments: 7 },
  { id: "TF-147", title: "Offline sync conflict handling", project: "Mobile app v3", assigneeId: "m8", priority: "High", due: "Dec 1", column: "in-progress", comments: 4 },
  { id: "TF-149", title: "Seat-based plan limits", project: "Pricing refresh", assigneeId: "m7", priority: "Medium", due: "Dec 6", column: "in-progress", comments: 1 },
  { id: "TF-133", title: "Keyboard shortcuts for cards", project: "Onboarding 2.0", assigneeId: "m2", priority: "Medium", due: "Nov 28", column: "review", comments: 3 },
  { id: "TF-140", title: "Push notification settings", project: "Mobile app v3", assigneeId: "m5", priority: "Medium", due: "Nov 30", column: "review", comments: 6 },
  { id: "TF-121", title: "Rate-limit public API", project: "Public API", assigneeId: "m4", priority: "High", due: "Nov 26", column: "done", comments: 9 },
  { id: "TF-126", title: "New pricing page hero", project: "Pricing refresh", assigneeId: "m3", priority: "Low", due: "Nov 25", column: "done", comments: 2 },
];

/* ─── Billing ──────────────────────────────────────────────────── */

export const invoices = [
  { id: "INV-2048", date: "2026-11-01", amount: 80, status: "Paid" },
  { id: "INV-1936", date: "2026-10-01", amount: 80, status: "Paid" },
  { id: "INV-1824", date: "2026-09-01", amount: 70, status: "Paid" },
  { id: "INV-1712", date: "2026-08-01", amount: 70, status: "Paid" },
];
