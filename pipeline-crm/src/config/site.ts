/**
 * Site-wide configuration.
 * Change the product name, copy, links and pricing here — every page reads from this file.
 */
export const siteConfig = {
  name: "Pipeline",
  tagline: "The CRM small sales teams actually keep up to date",
  description:
    "Pipeline is a simple sales CRM for teams of 2 to 50. See every deal on one board, follow up on time and forecast revenue without a spreadsheet.",
  url: "https://example.com",
  supportEmail: "sales@example.com",
  social: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "Product", href: "/#features" },
    { label: "Integrations", href: "/#integrations" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ],
};

export type Plan = {
  id: string;
  name: string;
  description: string;
  monthly: number; // price per seat
  yearly: number; // price per seat per month when billed yearly
  features: string[];
  cta: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    description: "For founders doing their own selling.",
    monthly: 0,
    yearly: 0,
    features: ["1 user", "1 pipeline", "Up to 250 contacts", "Gmail and Outlook sync"],
    cta: "Start for free",
  },
  {
    id: "team",
    name: "Team",
    description: "For small teams closing deals every week.",
    monthly: 19,
    yearly: 15,
    features: [
      "Up to 15 users",
      "Unlimited pipelines and contacts",
      "Follow-up reminders and sequences",
      "Revenue forecasting",
      "Zapier, Slack and calendar integrations",
    ],
    cta: "Start 14-day trial",
    popular: true,
  },
  {
    id: "growth",
    name: "Growth",
    description: "For sales teams with managers and quotas.",
    monthly: 39,
    yearly: 32,
    features: [
      "Unlimited users",
      "Quotas and team leaderboards",
      "Custom fields and deal rotting alerts",
      "Roles, permissions and audit log",
      "Onboarding call and priority support",
    ],
    cta: "Talk to sales",
  },
];

export const faqs = [
  {
    q: "How long does it take to set up?",
    a: "Most teams are working in Pipeline the same afternoon. Import contacts from a CSV, HubSpot or Salesforce, connect your inbox, and your deals are on the board in minutes.",
  },
  {
    q: "Can I import from my current CRM or spreadsheet?",
    a: "Yes. Pipeline maps columns automatically for CSV, Excel, HubSpot, Pipedrive and Salesforce exports, and flags duplicates before anything is created.",
  },
  {
    q: "Is pricing per user?",
    a: "Yes, paid plans are billed per active seat. Viewers who only read reports are free, and you’re never charged for deactivated users.",
  },
  {
    q: "Does Pipeline work on mobile?",
    a: "The whole app works in any mobile browser, so reps can update deals and log calls between meetings.",
  },
  {
    q: "Is our customer data secure?",
    a: "Data is encrypted in transit and at rest, backed up daily, and you can export everything at any time. Growth adds roles, permissions and an audit log.",
  },
];
