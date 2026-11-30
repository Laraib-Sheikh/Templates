/**
 * All page content lives here. Edit this file to rebrand the template —
 * no need to touch the components.
 */
export const site = {
  name: "MailWave",
  tagline: "Email marketing on autopilot",
  description:
    "MailWave is the email marketing and automation platform that writes, sends and optimizes every campaign — so your list grows while you sleep.",
  url: "https://example.com",
  email: "hello@example.com",
  nav: [
    { label: "Automations", href: "#automations" },
    { label: "Results", href: "#results" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Start free", href: "#pricing" },
  social: [
    { label: "X", href: "https://x.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};

export const hero = {
  kicker: "New · AI subject-line lab",
  // Words wrapped in *asterisks* are highlighted in the accent color.
  title: "Emails that *ride the wave* to every inbox.",
  subtitle:
    "Design beautiful campaigns, build automations visually and let MailWave pick the perfect send time for every subscriber.",
  primary: { label: "Start free — 2,500 contacts", href: "#pricing" },
  secondary: { label: "See an automation", href: "#automations" },
  // The mock campaign window under the headline.
  preview: {
    from: "Nova Coffee",
    subject: "Your first bag ships today ☕",
    snippet: "Fresh from the roaster — here’s how to brew it like a pro.",
    audience: 24812,
    sent: 78, // percent
    stats: [
      { value: 51.3, decimals: 1, suffix: "%", label: "Open rate" },
      { value: 14.8, decimals: 1, suffix: "%", label: "Click rate" },
      { value: 9.2, decimals: 1, suffix: "K", label: "Revenue ($)" },
    ],
  },
};

export const manifesto =
  "Great email isn’t blasting a list. It’s the right message, to the right person, at the exact moment they want it. MailWave turns every signup, click and purchase into a conversation that feels personal — at any scale.";

export const logos = ["Nova Coffee", "Kitepeak", "Loomly", "Fernhouse", "Brightbox", "Oakline", "Pixelpine", "Sundial"];

/** Automation flow builder. `kind` picks the icon and color of each node. */
export type FlowNode = {
  id: string;
  kind: "trigger" | "wait" | "condition" | "email";
  label: string;
  title: string;
  detail: string;
  metric: { value: string; label: string };
};

export const automation = {
  name: "Welcome series",
  nodes: {
    trigger: {
      id: "trigger",
      kind: "trigger",
      label: "Trigger",
      title: "Joins newsletter",
      detail: "Starts the moment someone signs up through any form, landing page or checkout opt-in.",
      metric: { value: "1,284", label: "entered this week" },
    },
    wait: {
      id: "wait",
      kind: "wait",
      label: "Wait",
      title: "Wait 2 days",
      detail: "Gives new subscribers time to read your welcome email. Smart delay shifts delivery to each person’s best hour.",
      metric: { value: "48h", label: "smart delay" },
    },
    condition: {
      id: "condition",
      kind: "condition",
      label: "Condition",
      title: "Opened welcome?",
      detail: "Splits the audience based on engagement, so engaged readers move ahead and quiet ones get a second chance.",
      metric: { value: "62%", label: "take the yes path" },
    },
    yes: {
      id: "yes",
      kind: "email",
      label: "Email · Yes",
      title: "Product tour",
      detail: "Engaged subscribers get a guided tour of your best sellers with a personal recommendation block.",
      metric: { value: "18.4%", label: "click rate" },
    },
    no: {
      id: "no",
      kind: "email",
      label: "Email · No",
      title: "Resend, new subject",
      detail: "Everyone else gets the welcome again with an AI-rewritten subject line that wins back up to a third of them.",
      metric: { value: "+31%", label: "extra opens" },
    },
  } satisfies Record<string, FlowNode>,
};

export const results = {
  openRate: { value: 48.6, change: "+6.2 pts", trend: [31, 33, 36, 35, 39, 41, 40, 44, 46, 45, 48, 49] },
  clickRate: { value: 12.4, change: "+3.1 pts", bars: [6, 7, 7.5, 8, 9, 8.6, 10, 11, 10.5, 12, 12.4, 13] },
  revenue: {
    value: 184,
    change: "+42% vs last quarter",
    months: [
      { label: "Jan", value: 92 },
      { label: "Feb", value: 104 },
      { label: "Mar", value: 118 },
      { label: "Apr", value: 129 },
      { label: "May", value: 141 },
      { label: "Jun", value: 156 },
      { label: "Jul", value: 170 },
      { label: "Aug", value: 184 },
    ],
  },
  growth: {
    value: 3214,
    change: "new subscribers this month",
    sources: [
      { label: "Pop-up forms", value: 46 },
      { label: "Checkout opt-in", value: 31 },
      { label: "Landing pages", value: 15 },
      { label: "Referrals", value: 8 },
    ],
  },
  deliverability: 99.2,
};

export const integrationCategories = ["All", "E-commerce", "CRM", "Analytics", "Forms", "Messaging"] as const;
export type IntegrationCategory = (typeof integrationCategories)[number];

/** Fictional brands — swap for real ones (and real logos) in your product. */
export const integrations: { name: string; category: Exclude<IntegrationCategory, "All">; body: string; hue: number }[] = [
  { name: "Shopnest", category: "E-commerce", body: "Sync orders, carts and products.", hue: 320 },
  { name: "Cartly", category: "E-commerce", body: "Abandoned-cart flows in one click.", hue: 280 },
  { name: "Stallio", category: "E-commerce", body: "Marketplace buyers as contacts.", hue: 20 },
  { name: "Pipedrift", category: "CRM", body: "Two-way contact and deal sync.", hue: 200 },
  { name: "Hubbly", category: "CRM", body: "Lifecycle stages as segments.", hue: 15 },
  { name: "Clientry", category: "CRM", body: "Trigger flows from deal changes.", hue: 160 },
  { name: "Metricly", category: "Analytics", body: "Revenue attribution per email.", hue: 45 },
  { name: "Trackwise", category: "Analytics", body: "UTM tagging done automatically.", hue: 130 },
  { name: "Formstack", category: "Forms", body: "Every response becomes a subscriber.", hue: 260 },
  { name: "Typewell", category: "Forms", body: "Conversational sign-up forms.", hue: 340 },
  { name: "Pingbox", category: "Messaging", body: "SMS fallback when emails go unread.", hue: 185 },
  { name: "Chatterly", category: "Messaging", body: "Live chat leads straight to lists.", hue: 300 },
];

export const features = [
  {
    title: "Drag-and-drop designer",
    body: "Build on-brand emails from blocks that look perfect in every inbox, on every screen, in light and dark mode.",
    points: ["120+ templates", "Brand kit & fonts", "Dark-mode preview"],
  },
  {
    title: "AI writing assistant",
    body: "Generate subject lines, preview text and whole sections in your brand voice, then A/B test them automatically.",
    points: ["Subject-line lab", "Tone controls", "Auto A/B testing"],
  },
  {
    title: "Smart segmentation",
    body: "Slice your audience by behavior, purchases and predicted lifetime value. Segments update themselves in real time.",
    points: ["Predictive CLV", "Live segments", "Lookalike groups"],
  },
  {
    title: "Deliverability built in",
    body: "Dedicated IPs, automatic warm-up and inbox placement tests keep your emails out of the spam folder.",
    points: ["SPF, DKIM & DMARC", "IP warm-up", "Spam score checks"],
  },
];

/** Contact-list sizes offered by the pricing slider and their price multiplier. */
export const listSizes = [
  { contacts: 2500, factor: 1 },
  { contacts: 10000, factor: 2.2 },
  { contacts: 25000, factor: 4 },
  { contacts: 50000, factor: 6.5 },
  { contacts: 100000, factor: 10 },
  { contacts: 250000, factor: 19 },
];

export type Plan = {
  name: string;
  audience: string;
  monthly: number; // price for the smallest list size
  features: string[];
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    audience: "For new senders",
    monthly: 15,
    features: ["Unlimited emails", "Drag-and-drop designer", "Basic automations", "Sign-up forms"],
  },
  {
    name: "Growth",
    audience: "For growing brands",
    monthly: 39,
    features: ["Everything in Starter", "Visual flow builder", "AI writing assistant", "A/B & send-time testing", "Revenue reporting"],
    highlight: true,
  },
  {
    name: "Scale",
    audience: "For high-volume teams",
    monthly: 99,
    features: ["Everything in Growth", "Dedicated IP", "Predictive segments", "SSO & roles", "Priority support"],
  },
];

export const yearlyDiscount = 0.15; // 15% off when billed yearly

export const faqs = [
  {
    q: "Can I import my existing list?",
    a: "Yes. Upload a CSV or connect your current provider and MailWave imports contacts, tags and unsubscribes in minutes.",
  },
  {
    q: "Do you count unsubscribed contacts?",
    a: "No. You only pay for subscribed contacts. Unsubscribes and bounces are kept for compliance but never billed.",
  },
  {
    q: "How do you protect deliverability?",
    a: "Every account gets authenticated sending, automatic list cleaning and spam checks before each campaign goes out.",
  },
  {
    q: "Is MailWave GDPR and CAN-SPAM compliant?",
    a: "Yes. Double opt-in, consent logging, one-click unsubscribe and data export are built in on every plan.",
  },
  {
    q: "Is there a free plan?",
    a: "Every plan starts with a 14-day free trial, and the Starter plan is free forever up to 500 contacts.",
  },
];
