/**
 * Mock data for the dashboard. Replace these with calls to your database or API.
 */

export const currentUser = {
  name: "Marcus Reid",
  email: "marcus@brightpath.io",
  plan: "Team",
};

export const stats = [
  { label: "Open pipeline", value: "$412,800", change: 14.2 },
  { label: "Won this month", value: "$86,450", change: 21.7 },
  { label: "Win rate", value: "31%", change: 3.4 },
  { label: "Avg. sales cycle", value: "23 days", change: -8.5, invertGood: true },
];

/** Closed-won revenue per month (used by the area chart). */
export const revenueByMonth = [
  { month: "Jan", value: 31200 },
  { month: "Feb", value: 28400 },
  { month: "Mar", value: 36900 },
  { month: "Apr", value: 41300 },
  { month: "May", value: 39800 },
  { month: "Jun", value: 47600 },
  { month: "Jul", value: 52100 },
  { month: "Aug", value: 49700 },
  { month: "Sep", value: 58300 },
  { month: "Oct", value: 64900 },
  { month: "Nov", value: 71200 },
  { month: "Dec", value: 86450 },
];

export const leadSources = [
  { source: "Inbound website", share: 36 },
  { source: "Referrals", share: 27 },
  { source: "Outbound email", share: 18 },
  { source: "Events", share: 12 },
  { source: "Partners", share: 7 },
];

export const team = [
  { name: "Marcus Reid", won: 38200, quota: 45000 },
  { name: "Priya Nair", won: 29750, quota: 35000 },
  { name: "Tom Becker", won: 12100, quota: 30000 },
  { name: "Lena Ortiz", won: 6400, quota: 20000 },
];

export type Stage = "Lead" | "Qualified" | "Proposal" | "Won";
export const stages: Stage[] = ["Lead", "Qualified", "Proposal", "Won"];

export type Deal = {
  id: string;
  company: string;
  title: string;
  value: number;
  stage: Stage;
  owner: string;
  closeDate: string;
};

export const deals: Deal[] = [
  { id: "d1", company: "Northwind Logistics", title: "Fleet tracking rollout", value: 24000, stage: "Lead", owner: "Priya Nair", closeDate: "2027-01-30" },
  { id: "d2", company: "Lumen Dental", title: "3-clinic license", value: 8400, stage: "Lead", owner: "Tom Becker", closeDate: "2027-01-15" },
  { id: "d3", company: "Harbor & Pine", title: "Annual plan upgrade", value: 5200, stage: "Lead", owner: "Lena Ortiz", closeDate: "2027-02-05" },
  { id: "d4", company: "Atlas Fitness", title: "Franchise pilot", value: 15600, stage: "Lead", owner: "Marcus Reid", closeDate: "2027-02-20" },
  { id: "d5", company: "Greenleaf Foods", title: "Wholesale portal", value: 32000, stage: "Qualified", owner: "Marcus Reid", closeDate: "2026-12-22" },
  { id: "d6", company: "Brightline Media", title: "Agency workspace", value: 11800, stage: "Qualified", owner: "Priya Nair", closeDate: "2026-12-18" },
  { id: "d7", company: "Cobalt Robotics", title: "Service contract", value: 46500, stage: "Qualified", owner: "Tom Becker", closeDate: "2027-01-08" },
  { id: "d8", company: "Sora Studio", title: "Design team seats", value: 6900, stage: "Proposal", owner: "Lena Ortiz", closeDate: "2026-12-12" },
  { id: "d9", company: "Fieldstone Realty", title: "Brokerage expansion", value: 28700, stage: "Proposal", owner: "Marcus Reid", closeDate: "2026-12-10" },
  { id: "d10", company: "Kite Payments", title: "Enterprise onboarding", value: 54000, stage: "Proposal", owner: "Priya Nair", closeDate: "2026-12-19" },
  { id: "d11", company: "Orbit Labs", title: "2-year renewal", value: 19200, stage: "Won", owner: "Marcus Reid", closeDate: "2026-11-21" },
  { id: "d12", company: "Maple & Co.", title: "Retail POS bundle", value: 12450, stage: "Won", owner: "Tom Becker", closeDate: "2026-11-18" },
  { id: "d13", company: "Vela Health", title: "Clinic network license", value: 54800, stage: "Won", owner: "Priya Nair", closeDate: "2026-11-09" },
];

export type ContactStatus = "Lead" | "Customer" | "Inactive";

export type Contact = {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  status: ContactStatus;
  owner: string;
  lastContacted: string;
};

export const contacts: Contact[] = [
  { id: "c1", name: "Olivia Martin", email: "olivia@greenleaf.com", company: "Greenleaf Foods", title: "COO", status: "Lead", owner: "Marcus Reid", lastContacted: "2026-11-26" },
  { id: "c2", name: "Daniel Cho", email: "daniel@kitepay.io", company: "Kite Payments", title: "VP Operations", status: "Lead", owner: "Priya Nair", lastContacted: "2026-11-25" },
  { id: "c3", name: "Emma Davis", email: "emma@lumendental.com", company: "Lumen Dental", title: "Practice Manager", status: "Lead", owner: "Tom Becker", lastContacted: "2026-11-24" },
  { id: "c4", name: "Noah Wilson", email: "noah@orbitlabs.dev", company: "Orbit Labs", title: "CTO", status: "Customer", owner: "Marcus Reid", lastContacted: "2026-11-21" },
  { id: "c5", name: "Ava Thompson", email: "ava@velahealth.com", company: "Vela Health", title: "Head of IT", status: "Customer", owner: "Priya Nair", lastContacted: "2026-11-19" },
  { id: "c6", name: "Elijah Brown", email: "elijah@harborpine.com", company: "Harbor & Pine", title: "Owner", status: "Lead", owner: "Lena Ortiz", lastContacted: "2026-11-17" },
  { id: "c7", name: "Sophia Garcia", email: "sophia@maple.co", company: "Maple & Co.", title: "Founder", status: "Customer", owner: "Tom Becker", lastContacted: "2026-11-14" },
  { id: "c8", name: "James Miller", email: "james@cobaltrobotics.com", company: "Cobalt Robotics", title: "Procurement Lead", status: "Lead", owner: "Tom Becker", lastContacted: "2026-11-12" },
  { id: "c9", name: "Isabella Moore", email: "isabella@fieldstone.re", company: "Fieldstone Realty", title: "Managing Broker", status: "Lead", owner: "Marcus Reid", lastContacted: "2026-11-10" },
  { id: "c10", name: "Lucas Taylor", email: "lucas@sorastudio.design", company: "Sora Studio", title: "Design Director", status: "Lead", owner: "Lena Ortiz", lastContacted: "2026-11-06" },
  { id: "c11", name: "Mia Anderson", email: "mia@atlasfit.com", company: "Atlas Fitness", title: "Franchise Ops", status: "Inactive", owner: "Marcus Reid", lastContacted: "2026-09-27" },
  { id: "c12", name: "Henry Thomas", email: "henry@brightline.media", company: "Brightline Media", title: "Partner", status: "Customer", owner: "Priya Nair", lastContacted: "2026-11-03" },
];

export const upcomingTasks = [
  { title: "Send revised proposal to Kite Payments", due: "Today, 2:00 PM", owner: "Priya Nair" },
  { title: "Discovery call with Greenleaf Foods", due: "Today, 4:30 PM", owner: "Marcus Reid" },
  { title: "Follow up with Lumen Dental on pricing", due: "Tomorrow", owner: "Tom Becker" },
  { title: "Contract review with Fieldstone Realty", due: "Fri, Dec 4", owner: "Marcus Reid" },
];

export const recentActivity = [
  { who: "Priya Nair", what: "moved Kite Payments to Proposal", when: "8 min ago" },
  { who: "Marcus Reid", what: "won Orbit Labs ($19,200)", when: "2 hours ago" },
  { who: "Tom Becker", what: "logged a call with Cobalt Robotics", when: "4 hours ago" },
  { who: "Lena Ortiz", what: "added 14 contacts from a CSV import", when: "Yesterday" },
  { who: "Marcus Reid", what: "scheduled a demo with Greenleaf Foods", when: "Yesterday" },
];

export const invoices = [
  { id: "INV-3048", date: "2026-11-01", amount: 76, status: "Paid" },
  { id: "INV-3036", date: "2026-10-01", amount: 76, status: "Paid" },
  { id: "INV-3024", date: "2026-09-01", amount: 57, status: "Paid" },
  { id: "INV-3012", date: "2026-08-01", amount: 57, status: "Paid" },
];

export function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}
