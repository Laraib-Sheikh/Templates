/**
 * Site-wide configuration.
 * Change the product name, copy, links and pricing here — every page reads from this file.
 */
export const siteConfig = {
  name: "Ledgerly",
  tagline: "Invoices out, expenses in, books always balanced",
  description:
    "Ledgerly is invoicing and expense tracking for freelancers and small businesses. Send polished invoices, snap receipts and see your real profit at a glance.",
  url: "https://example.com",
  supportEmail: "billing@example.com",
  social: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "Features", href: "/#features" },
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
  yearly: number; // price per month when billed yearly
  features: string[];
  cta: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    description: "For freelancers sending their first invoices.",
    monthly: 0,
    yearly: 0,
    features: ["5 invoices per month", "3 clients", "Expense tracking", "Card and bank payments"],
    cta: "Start for free",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For full-time freelancers and studios.",
    monthly: 19,
    yearly: 15,
    features: [
      "Unlimited invoices and clients",
      "Recurring invoices and auto-reminders",
      "Receipt scanning",
      "Multi-currency",
      "Profit & loss and tax reports",
    ],
    cta: "Start 30-day trial",
    popular: true,
  },
  {
    id: "business",
    name: "Business",
    description: "For small businesses with a team.",
    monthly: 49,
    yearly: 39,
    features: [
      "Everything in Pro",
      "Up to 10 team members",
      "Accountant access",
      "Approval workflows for expenses",
      "Priority phone support",
    ],
    cta: "Contact sales",
  },
];

export const faqs = [
  {
    q: "How do my clients pay me?",
    a: "Every invoice includes a secure payment link. Clients can pay by card or bank transfer, and the invoice is marked as paid automatically.",
  },
  {
    q: "Does Ledgerly replace my accountant?",
    a: "No — it makes them faster. Invite your accountant for free and give them read-only access to reports, receipts and exports.",
  },
  {
    q: "Can I invoice in other currencies?",
    a: "Yes. Pro and Business support more than 130 currencies and show your totals in your home currency using daily exchange rates.",
  },
  {
    q: "How does receipt scanning work?",
    a: "Snap a photo or forward an email receipt. Ledgerly reads the merchant, date, amount and tax, and files it in the right category.",
  },
  {
    q: "Is my financial data secure?",
    a: "Data is encrypted in transit and at rest, and we never sell or share it. You can export everything to CSV or PDF at any time.",
  },
];
