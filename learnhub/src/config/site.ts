/**
 * Site-wide configuration.
 * Change the product name, copy, links and pricing here — every page reads from this file.
 */
export const siteConfig = {
  name: "LearnHub",
  tagline: "Turn what you know into a course business",
  description:
    "LearnHub gives creators everything to build, sell and teach online courses: a course builder, checkout, student community and certificates in one place.",
  url: "https://example.com",
  supportEmail: "creators@example.com",
  social: {
    twitter: "https://twitter.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "Features", href: "/#features" },
    { label: "Courses", href: "/#catalog" },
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
    id: "starter",
    name: "Starter",
    description: "Launch your first course and test the waters.",
    monthly: 0,
    yearly: 0,
    features: ["1 published course", "Unlimited students", "Built-in checkout", "8% transaction fee"],
    cta: "Start for free",
  },
  {
    id: "creator",
    name: "Creator",
    description: "For creators building a real course business.",
    monthly: 39,
    yearly: 32,
    features: [
      "Unlimited courses",
      "0% transaction fees",
      "Quizzes and certificates",
      "Coupons, bundles and payment plans",
      "Custom domain",
    ],
    cta: "Start 14-day trial",
    popular: true,
  },
  {
    id: "academy",
    name: "Academy",
    description: "For schools and teams teaching at scale.",
    monthly: 119,
    yearly: 99,
    features: [
      "Everything in Creator",
      "5 instructor seats",
      "Cohorts and live sessions",
      "White-label student app",
      "API and webhooks",
    ],
    cta: "Talk to sales",
  },
];

export const faqs = [
  {
    q: "Do I need technical skills to build a course?",
    a: "No. Drag lessons into modules, upload video, add quizzes and you’re done. Your course site, checkout and student area are created for you.",
  },
  {
    q: "How do I get paid?",
    a: "Students pay through the built-in checkout with cards, Apple Pay and Google Pay. Payouts land in your bank account every week.",
  },
  {
    q: "Can I host my videos on LearnHub?",
    a: "Yes. Unlimited video hosting with adaptive streaming is included on every plan, so there is no separate video bill.",
  },
  {
    q: "Can I move my existing students over?",
    a: "Import students from a CSV or from platforms like Teachable and Thinkific. They keep their progress and get a welcome email.",
  },
  {
    q: "What happens if I cancel?",
    a: "You can export your courses, students and sales data at any time. Students keep access until the end of your billing period.",
  },
];
