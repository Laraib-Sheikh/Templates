/**
 * Site-wide configuration.
 * Change the product name, copy, links and pricing here — every page reads from this file.
 */
export const siteConfig = {
  name: "Quill",
  tagline: "Write campaigns that sound like you, ten times faster",
  description:
    "Quill is the AI writing assistant for marketing teams. Draft blog posts, ads, emails and landing pages in your brand voice, then polish them with suggestions you can trust.",
  url: "https://example.com",
  supportEmail: "hello@example.com",
  social: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "Features", href: "/#features" },
    { label: "Use cases", href: "/#use-cases" },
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
    id: "free",
    name: "Free",
    description: "For trying Quill on your next post.",
    monthly: 0,
    yearly: 0,
    features: ["10,000 words per month", "1 brand voice", "30+ templates", "Grammar and tone checks"],
    cta: "Start writing free",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For marketers who publish every week.",
    monthly: 24,
    yearly: 19,
    features: [
      "100,000 words per month",
      "5 brand voices",
      "SEO briefs and keyword scoring",
      "Plagiarism checker",
      "Chrome and Google Docs add-ons",
    ],
    cta: "Start 7-day trial",
    popular: true,
  },
  {
    id: "team",
    name: "Team",
    description: "For content teams with an editorial process.",
    monthly: 79,
    yearly: 64,
    features: [
      "Unlimited words",
      "Unlimited brand voices",
      "Shared style guide and glossary",
      "Review and approval workflow",
      "SSO and admin controls",
    ],
    cta: "Talk to sales",
  },
];

export const faqs = [
  {
    q: "Will the writing sound like AI?",
    a: "Quill learns your brand voice from a few samples of your best work, then checks every draft against it. You get copy that reads like your team wrote it on a good day.",
  },
  {
    q: "Who owns the content Quill writes?",
    a: "You do. Everything you generate is yours to publish, edit and sell. We never use your documents to train models for other customers.",
  },
  {
    q: "Does Quill check facts and plagiarism?",
    a: "Pro and Team plans include a plagiarism scan on every document, and Quill flags claims that need a source so an editor can verify them before publishing.",
  },
  {
    q: "Which languages are supported?",
    a: "Quill writes in 25 languages, including English, Spanish, French, German, Portuguese and Japanese, and can translate a finished piece while keeping your tone.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes. Change or cancel your plan from the billing page whenever you like. Unused words don’t roll over, but your documents stay available to export.",
  },
];
