/**
 * All page content lives here. Edit this file to rebrand the template —
 * no need to touch the components.
 */
export const site = {
  name: "Lumora",
  description:
    "Lumora is the AI cloud that deploys, scales and protects your apps automatically — so your team can ship instead of babysitting servers.",
  url: "https://example.com",
  email: "hello@example.com",
  nav: [
    { label: "Products", href: "#products" },
    { label: "Features", href: "#features" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Get early access", href: "#pricing" },
  social: [
    { label: "X", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Discord", href: "https://discord.com" },
  ],
};

export const hero = {
  kicker: "AI cloud for builders",
  // Words wrapped in *asterisks* are highlighted in neon.
  title: "Ship *faster.* Scale *smarter.* Sleep *better.*",
  subtitle:
    "Push your code. Lumora handles the servers, scaling, security and monitoring — tuned by AI, every second of the day.",
  primary: { label: "Start building free", href: "#pricing" },
  secondary: { label: "Watch the demo", href: "#process" },
  stats: [
    { value: 99.99, decimals: 2, suffix: "%", label: "Uptime, last 90 days" },
    { value: 4.2, decimals: 1, suffix: "×", label: "Faster deploys" },
    { value: 38, decimals: 0, suffix: "ms", label: "Median global latency" },
  ],
};

export const manifesto =
  "We believe infrastructure should be invisible. No pagers at 3am, no capacity spreadsheets, no YAML archaeology. Just your product, running fast everywhere, while the cloud quietly takes care of itself.";

export const logos = ["Vertex", "Quantix", "Helio", "Orbitly", "Northstar", "Kinetic", "Parallax", "Brightwave"];

export const products = {
  featured: {
    tag: "Flagship",
    name: "Autopilot",
    body: "A self-tuning runtime that watches traffic, predicts spikes and resizes your stack before users ever notice.",
    href: "#pricing",
  },
  items: [
    { name: "Edge Deploy", body: "Global deploys to 40+ regions in under a minute.", metric: "40+", unit: "regions" },
    { name: "Sentinel", body: "AI threat detection that blocks attacks in real time.", metric: "0.4", unit: "sec to block" },
    { name: "Insight", body: "Logs, traces and metrics unified in one timeline.", metric: "1", unit: "dashboard" },
    { name: "Vault", body: "Encrypted secrets with automatic rotation.", metric: "256", unit: "bit AES" },
  ],
};

export const features = [
  {
    title: "Automatic scaling",
    body: "Capacity follows demand to the second. Pay for what you use, never get caught short on launch day.",
    points: ["Predictive scale-up", "Scale to zero", "Per-region limits"],
  },
  {
    title: "Zero-config deploys",
    body: "Connect a repository and every push becomes a live preview. Merge to main and it's in production.",
    points: ["Preview URLs", "Instant rollbacks", "Branch environments"],
  },
  {
    title: "Built-in security",
    body: "Firewalls, DDoS protection and dependency scanning that update themselves as new threats appear.",
    points: ["WAF & DDoS shield", "SOC 2 Type II", "SSO & audit logs"],
  },
  {
    title: "Real-time observability",
    body: "See every request across every region, with AI that explains anomalies in plain language.",
    points: ["Live tracing", "Anomaly alerts", "Cost insights"],
  },
];

export const process = [
  { step: "Connect", body: "Link GitHub, GitLab or Bitbucket. Lumora detects your framework and builds it.", time: "30s" },
  { step: "Configure", body: "AI picks regions, instance sizes and caching rules from your real traffic.", time: "2 min" },
  { step: "Launch", body: "Your app goes live worldwide with HTTPS, CDN and monitoring switched on.", time: "45s" },
  { step: "Evolve", body: "Autopilot keeps tuning cost, speed and security while you build what's next.", time: "24/7" },
];

export const analytics = {
  health: [
    { label: "Healthy", value: 82 },
    { label: "Degraded", value: 13 },
    { label: "Incident", value: 5 },
  ],
  performance: [
    { label: "Jan", value: 41 },
    { label: "Feb", value: 48 },
    { label: "Mar", value: 52 },
    { label: "Apr", value: 61 },
    { label: "May", value: 58 },
    { label: "Jun", value: 70 },
    { label: "Jul", value: 76 },
    { label: "Aug", value: 83 },
  ],
  regions: [
    { city: "Frankfurt", zone: "eu-central", before: 31, after: 12 },
    { city: "Virginia", zone: "us-east", before: 42, after: 17 },
    { city: "Singapore", zone: "ap-southeast", before: 58, after: 24 },
    { city: "São Paulo", zone: "sa-east", before: 66, after: 29 },
  ],
  score: 92,
};

export const marquee = [
  "12M+ requests per minute",
  "800K+ deployments",
  "SOC 2 Type II certified",
  "62% average cost reduction",
  "40+ edge regions",
  "4,000+ teams onboard",
];

export type Plan = {
  name: string;
  audience: string;
  monthly: number; // per seat
  features: string[];
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Launch",
    audience: "For solo builders",
    monthly: 19,
    features: ["3 projects", "Edge deploys", "Basic monitoring", "Community support"],
  },
  {
    name: "Scale",
    audience: "For growing teams",
    monthly: 39,
    features: ["Unlimited projects", "Autopilot scaling", "Sentinel security", "Insight dashboards", "Priority support"],
    highlight: true,
  },
  {
    name: "Enterprise",
    audience: "For large organizations",
    monthly: 89,
    features: ["Everything in Scale", "Dedicated regions", "SSO & audit logs", "99.99% SLA", "Named engineer"],
  },
];

export const yearlyDiscount = 0.2; // 20% off when billed yearly

export const faqs = [
  {
    q: "What is Lumora?",
    a: "Lumora is a cloud platform that deploys your applications and then keeps them fast, secure and cost-efficient automatically using AI.",
  },
  {
    q: "Which languages and frameworks are supported?",
    a: "Anything that runs in a container, plus zero-config support for Next.js, Remix, Astro, Django, Rails, Laravel, Go and Rust.",
  },
  {
    q: "Can I move my existing app over?",
    a: "Yes. Most teams migrate in an afternoon. Connect your repository, import environment variables and point your domain.",
  },
  {
    q: "How does billing work?",
    a: "You pay per seat, monthly or yearly. Usage above your plan's included resources is billed at transparent per-unit rates.",
  },
  {
    q: "Is there a free trial?",
    a: "Every plan includes a 14-day free trial with full features. No credit card required.",
  },
];
