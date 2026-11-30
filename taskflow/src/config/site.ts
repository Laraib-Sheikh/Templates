/**
 * Site-wide configuration.
 * Change the product name, copy, links and pricing here — every page reads from this file.
 */
export const siteConfig = {
  name: "TaskFlow",
  tagline: "Plan, track and ship together — from anywhere",
  description:
    "TaskFlow is the project management workspace for remote teams: kanban boards, projects, async updates and workload views in one calm place.",
  url: "https://example.com",
  supportEmail: "hello@example.com",
  social: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "Features", href: "/#features" },
    { label: "Workflow", href: "/#workflow" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ],
};

export type Plan = {
  id: string;
  name: string;
  description: string;
  monthly: number;
  yearly: number; // price per member per month when billed yearly
  features: string[];
  cta: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    description: "For small crews getting organized.",
    monthly: 0,
    yearly: 0,
    features: ["Up to 5 members", "3 active projects", "Kanban boards", "7-day activity history"],
    cta: "Start for free",
  },
  {
    id: "team",
    name: "Team",
    description: "For remote teams shipping every week.",
    monthly: 12,
    yearly: 10,
    features: [
      "Unlimited members",
      "Unlimited projects",
      "Timeline & workload views",
      "Async standups and check-ins",
      "Slack, GitHub and Figma integrations",
    ],
    cta: "Start 14-day trial",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For distributed orgs with many teams.",
    monthly: 24,
    yearly: 20,
    features: [
      "Everything in Team",
      "Portfolios across teams",
      "SSO, SCIM & audit logs",
      "Guest access controls",
      "Dedicated success manager",
    ],
    cta: "Talk to sales",
  },
];

export const faqs = [
  {
    q: "How is TaskFlow priced?",
    a: "Paid plans are billed per member. Guests and viewers are always free, so you only pay for the people who do the work.",
  },
  {
    q: "Can we import from Trello, Asana or Jira?",
    a: "Yes. The importer brings over boards, tasks, assignees, due dates and comments in a few clicks, and you can run it again if your team moves in waves.",
  },
  {
    q: "Does TaskFlow work across time zones?",
    a: "It was built for it. Every due date shows in each person’s local time, standups are async, and the team page shows who is online right now.",
  },
  {
    q: "Is there a free trial?",
    a: "The Free plan has no time limit, and the Team plan comes with a 14-day trial. No credit card required.",
  },
  {
    q: "Is our data secure?",
    a: "Data is encrypted in transit and at rest, backed up daily and hosted in the region you choose. Enterprise adds SSO, SCIM and audit logs.",
  },
];
