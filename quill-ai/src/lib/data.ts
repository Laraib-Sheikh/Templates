/**
 * Mock data for the dashboard. Replace these with calls to your database or API.
 */

export const currentUser = {
  name: "Ava Brooks",
  email: "ava@fernway.co",
  plan: "Pro",
};

export const stats = [
  { label: "Words generated", value: "68,420", change: 18.4 },
  { label: "Documents published", value: "42", change: 9.1 },
  { label: "Avg. voice match", value: "91%", change: 2.3 },
  { label: "Editing time per doc", value: "14 min", change: -22.5, invertGood: true },
];

/** Words generated per month (used by the area chart). */
export const wordsByMonth = [
  { month: "Jan", value: 18200 },
  { month: "Feb", value: 21500 },
  { month: "Mar", value: 24800 },
  { month: "Apr", value: 23100 },
  { month: "May", value: 29400 },
  { month: "Jun", value: 33900 },
  { month: "Jul", value: 31200 },
  { month: "Aug", value: 38700 },
  { month: "Sep", value: 44100 },
  { month: "Oct", value: 51600 },
  { month: "Nov", value: 57300 },
  { month: "Dec", value: 68420 },
];

export const contentMix = [
  { type: "Blog posts", share: 38 },
  { type: "Emails", share: 24 },
  { type: "Ads", share: 17 },
  { type: "Social posts", share: 13 },
  { type: "Landing pages", share: 8 },
];

export type DocStatus = "Draft" | "In review" | "Published";
export type DocType = "Blog post" | "Email" | "Ad set" | "Social" | "Landing page";

export type Doc = {
  id: string;
  title: string;
  type: DocType;
  status: DocStatus;
  words: number;
  seo: number | null;
  author: string;
  updated: string;
  excerpt: string;
};

export const documents: Doc[] = [
  { id: "content-calendar", title: "5 ways to plan a calmer content calendar", type: "Blog post", status: "In review", words: 1840, seo: 87, author: "Ava Brooks", updated: "2026-11-26", excerpt: "Most content calendars fail in week three. Not because teams run out of ideas, but because every request lands on the same three people at once." },
  { id: "spring-launch-email", title: "Spring launch announcement", type: "Email", status: "Draft", words: 420, seo: null, author: "Ava Brooks", updated: "2026-11-25", excerpt: "Today we’re introducing templates for launch week, built from the campaigns our best customers ran this year." },
  { id: "q1-meta-ads", title: "Q1 prospecting ads for Meta", type: "Ad set", status: "Published", words: 310, seo: null, author: "Leo Park", updated: "2026-11-22", excerpt: "Plan a month of content in an hour. Quill drafts, you decide. Start free today." },
  { id: "onboarding-day-3", title: "Onboarding sequence: day 3 nudge", type: "Email", status: "Published", words: 280, seo: null, author: "Nina Shah", updated: "2026-11-20", excerpt: "You’ve written your first draft. Here’s how teams like yours turn it into a week of posts." },
  { id: "brand-voice-guide", title: "How to define your brand voice in one afternoon", type: "Blog post", status: "Published", words: 2210, seo: 94, author: "Leo Park", updated: "2026-11-18", excerpt: "A brand voice isn’t a list of adjectives. It’s a set of decisions you make the same way every time." },
  { id: "webinar-landing", title: "Webinar: content ops for small teams", type: "Landing page", status: "Draft", words: 650, seo: 72, author: "Ava Brooks", updated: "2026-11-17", excerpt: "Join us live for 45 minutes on building a content engine with a team of three." },
  { id: "linkedin-week-48", title: "LinkedIn posts, week 48", type: "Social", status: "In review", words: 540, seo: null, author: "Nina Shah", updated: "2026-11-15", excerpt: "Hot take: your content calendar needs fewer ideas, not more." },
  { id: "seo-briefs-explained", title: "SEO briefs explained for non-SEOs", type: "Blog post", status: "Draft", words: 960, seo: 64, author: "Sam Rivera", updated: "2026-11-12", excerpt: "You don’t need to know what a SERP is to write content that ranks. You need a good brief." },
];

export type DocSuggestion = {
  id: string;
  kind: "Clarity" | "Tone" | "SEO" | "Source";
  original: string;
  suggestion: string;
  reason: string;
};

/** AI suggestions shown in the editor side panel. */
export const docSuggestions: DocSuggestion[] = [
  {
    id: "s1",
    kind: "Clarity",
    original: "there is a lot of stuff to do and not enough time",
    suggestion: "every request lands on the same three people at once",
    reason: "More specific and closer to your brand voice.",
  },
  {
    id: "s2",
    kind: "SEO",
    original: "Plan ahead",
    suggestion: "Plan your content calendar a month ahead",
    reason: "Adds the target keyword to an H2.",
  },
  {
    id: "s3",
    kind: "Source",
    original: "Teams that batch content publish 2x more often.",
    suggestion: "Teams that batch content tend to publish more consistently.",
    reason: "This number has no source. Soften it or add a citation.",
  },
  {
    id: "s4",
    kind: "Tone",
    original: "You must stop doing this immediately.",
    suggestion: "Try dropping this habit for one sprint.",
    reason: "Your voice is warm and practical, not commanding.",
  },
];

export type MemberStatus = "Active" | "Invited" | "Suspended";

export type Member = {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Editor" | "Writer";
  status: MemberStatus;
  words: number;
  joined: string;
};

export const members: Member[] = [
  { id: "m1", name: "Ava Brooks", email: "ava@fernway.co", role: "Owner", status: "Active", words: 24180, joined: "2026-01-12" },
  { id: "m2", name: "Leo Park", email: "leo@fernway.co", role: "Editor", status: "Active", words: 15920, joined: "2026-02-03" },
  { id: "m3", name: "Nina Shah", email: "nina@fernway.co", role: "Writer", status: "Active", words: 13340, joined: "2026-03-18" },
  { id: "m4", name: "Sam Rivera", email: "sam@fernway.co", role: "Writer", status: "Active", words: 9870, joined: "2026-05-22" },
  { id: "m5", name: "Grace Kim", email: "grace@fernway.co", role: "Writer", status: "Invited", words: 0, joined: "2026-11-24" },
  { id: "m6", name: "Owen Hart", email: "owen@agencypartner.com", role: "Editor", status: "Active", words: 5110, joined: "2026-07-14" },
  { id: "m7", name: "Zoe Clarke", email: "zoe@fernway.co", role: "Writer", status: "Suspended", words: 0, joined: "2026-02-27" },
  { id: "m8", name: "Ravi Menon", email: "ravi@freelance.dev", role: "Writer", status: "Invited", words: 0, joined: "2026-11-26" },
];

export const recentActivity = [
  { who: "Leo Park", what: "approved “How to define your brand voice”", when: "5 min ago" },
  { who: "Nina Shah", what: "generated 12 LinkedIn posts", when: "1 hour ago" },
  { who: "Ava Brooks", what: "accepted 8 Quill suggestions", when: "3 hours ago" },
  { who: "Sam Rivera", what: "created an SEO brief for “content ops”", when: "Yesterday" },
  { who: "Owen Hart", what: "left 4 comments on “Spring launch”", when: "Yesterday" },
];

export const invoices = [
  { id: "INV-2048", date: "2026-11-01", amount: 24, status: "Paid" },
  { id: "INV-2036", date: "2026-10-01", amount: 24, status: "Paid" },
  { id: "INV-2024", date: "2026-09-01", amount: 24, status: "Paid" },
  { id: "INV-2012", date: "2026-08-01", amount: 24, status: "Paid" },
];
