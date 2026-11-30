/**
 * Site-wide configuration.
 * Change the product name, copy, links and pricing here — every page reads from this file.
 */
export const siteConfig = {
  name: "Bookly",
  tagline: "Fill your calendar while you focus on clients",
  description:
    "Bookly is online booking and scheduling for salons, coaches and clinics. Clients book 24/7, reminders go out automatically, and no-shows drop.",
  url: "https://example.com",
  supportEmail: "hello@example.com",
  /**
   * Seeded demo account (created on first run) and the public booking page `/book` shows.
   * Set to `null` to hide the "Explore the demo" button and skip the demo salon.
   */
  demoAccount: {
    email: "demo@example.com",
    password: "bookly-demo-2026",
    slug: "luma-hair-studio",
  } as { email: string; password: string; slug: string } | null,
  social: {
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "Features", href: "/#features" },
    { label: "Who it’s for", href: "/#industries" },
    { label: "Try booking", href: "/book" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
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
  /** Enforced by the app: staff calendars and bookings per month (Infinity = unlimited). */
  limits: { staff: number; bookingsPerMonth: number };
};

export const plans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    description: "For independent pros with one calendar.",
    monthly: 0,
    yearly: 0,
    features: [
      "1 staff calendar",
      "Up to 50 bookings a month",
      "Online booking page",
      "Email reminders",
    ],
    cta: "Start for free",
    limits: { staff: 1, bookingsPerMonth: 50 },
  },
  {
    id: "studio",
    name: "Studio",
    description: "For salons and practices with a small team.",
    monthly: 24,
    yearly: 19,
    features: [
      "Up to 5 staff calendars",
      "Unlimited bookings",
      "SMS + email reminders",
      "Deposits and prepayments",
      "Remove Bookly branding",
    ],
    cta: "Start 14-day trial",
    popular: true,
    limits: { staff: 5, bookingsPerMonth: Infinity },
  },
  {
    id: "clinic",
    name: "Clinic",
    description: "For multi-location businesses and clinics.",
    monthly: 59,
    yearly: 49,
    features: [
      "Unlimited staff calendars",
      "Multiple locations",
      "Intake forms and client notes",
      "Waitlist and recurring bookings",
      "Priority phone support",
    ],
    cta: "Talk to us",
    limits: { staff: Infinity, bookingsPerMonth: Infinity },
  },
];

export const faqs = [
  {
    q: "Do my clients need an account to book?",
    a: "No. Clients pick a service, a time and enter their name and phone or email. They get a confirmation instantly and can reschedule from the link in their reminder.",
  },
  {
    q: "Can I take deposits to cut no-shows?",
    a: "Yes. On Studio and Clinic you can require a deposit or full prepayment per service. Deposits are kept automatically if a client misses the appointment.",
  },
  {
    q: "Does it sync with Google Calendar or Outlook?",
    a: "Two-way sync is included on every plan, so personal events block booking slots and new appointments show up on your phone.",
  },
  {
    q: "Can I add the booking page to my website or Instagram?",
    a: "Every account gets a booking link and an embeddable widget. Paste the link into your Instagram bio or drop the widget onto any website.",
  },
  {
    q: "What happens after the free trial?",
    a: "You choose a plan or stay on Solo for free. Your bookings, clients and settings are kept either way. No credit card is needed to start.",
  },
];
