/**
 * All page content lives here. Edit this file to rebrand the template —
 * no need to touch the components.
 */
export const site = {
  name: "Cipher",
  tagline: "Threat detection that never blinks",
  description:
    "Cipher watches every endpoint, cloud account and identity in real time, stops attacks in seconds and explains exactly what happened.",
  url: "https://example.com",
  email: "security@example.com",
  nav: [
    { label: "Live feed", href: "#threats" },
    { label: "Detection", href: "#detection" },
    { label: "Platform", href: "#platform" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Book a demo", href: "#contact" },
  social: [
    { label: "X", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Status", href: "https://example.com/status" },
  ],
};

export const hero = {
  kicker: "Status: all systems protected",
  // Words wrapped in *asterisks* are highlighted in the accent color.
  title: "See every threat. *Stop it* before it spreads.",
  subtitle:
    "Cipher correlates billions of signals across endpoints, cloud and identity, then contains attacks automatically — in under four seconds, around the clock.",
  primary: { label: "Book a live demo", href: "#contact" },
  secondary: { label: "Watch the threat feed", href: "#threats" },
  stats: [
    { value: 3.8, decimals: 1, suffix: "s", label: "Mean time to contain" },
    { value: 99.7, decimals: 1, suffix: "%", label: "Detection accuracy" },
    { value: 24, decimals: 0, suffix: "/7", label: "Analyst coverage" },
  ],
};

/** Compliance strip under the hero. Styled text badges — no image files. */
export const compliance = [
  { name: "SOC 2", detail: "Type II" },
  { name: "ISO 27001", detail: "Certified" },
  { name: "GDPR", detail: "Compliant" },
  { name: "HIPAA", detail: "Ready" },
  { name: "PCI DSS", detail: "Level 1" },
];

export const manifesto =
  "Attackers only need to be right once. Your defense has to be right every second. Cipher gives lean security teams the eyes of a thousand analysts, so nothing slips through the noise and nobody burns out chasing false alarms.";

export type Severity = "critical" | "high" | "medium" | "low";

/** Fake events cycled by the live threat feed. */
export const threatEvents: { severity: Severity; title: string; source: string; action: string }[] = [
  { severity: "critical", title: "Ransomware encryption pattern", source: "endpoint · FIN-LAPTOP-22", action: "Host isolated" },
  { severity: "medium", title: "Impossible travel sign-in", source: "identity · j.rivera@", action: "MFA challenged" },
  { severity: "low", title: "Port scan from known scanner", source: "network · 203.0.113.0/24", action: "Logged" },
  { severity: "high", title: "Privilege escalation attempt", source: "cloud · prod-eks-04", action: "Session revoked" },
  { severity: "medium", title: "Suspicious OAuth app consent", source: "saas · workspace", action: "App blocked" },
  { severity: "low", title: "Outdated TLS client", source: "network · edge-lb-2", action: "Flagged" },
  { severity: "high", title: "Credential stuffing burst", source: "web · /login", action: "Rate limited" },
  { severity: "medium", title: "Public S3 bucket created", source: "cloud · s3://media-tmp", action: "Access revoked" },
  { severity: "critical", title: "C2 beacon to new domain", source: "endpoint · OPS-SRV-07", action: "Process killed" },
  { severity: "low", title: "Unusual login hour", source: "identity · a.chen@", action: "Watching" },
  { severity: "high", title: "Malicious macro executed", source: "endpoint · HR-DESK-03", action: "Quarantined" },
  { severity: "medium", title: "DNS tunneling suspected", source: "network · dns-int-1", action: "Domain sinkholed" },
];

export const feedStats = [
  { value: 2.4, decimals: 1, suffix: "B", label: "Signals analyzed today" },
  { value: 1284, decimals: 0, suffix: "", label: "Threats blocked" },
  { value: 0.02, decimals: 2, suffix: "%", label: "False-positive rate" },
];

export const detection = [
  {
    step: "Collect",
    body: "Lightweight sensors stream telemetry from endpoints, cloud APIs, identity providers and network edges.",
    stat: "60+ sources",
  },
  {
    step: "Analyze",
    body: "Behavioral AI scans every event against your baseline and 4M known attack patterns, then correlates the hits.",
    stat: "< 1s per event",
  },
  {
    step: "Respond",
    body: "Confirmed threats are contained automatically and a plain-language report lands in your channel.",
    stat: "3.8s to contain",
  },
];

export const features = [
  {
    title: "Extended detection & response",
    body: "One agent and one console for laptops, servers, containers and cloud workloads, with automatic containment built in.",
    points: ["Windows, macOS & Linux", "Kubernetes runtime", "One-click rollback"],
  },
  {
    title: "Identity threat protection",
    body: "Spot account takeover, risky consent grants and lateral movement across your identity providers before damage is done.",
    points: ["Impossible-travel alerts", "Session revocation", "Privileged account watch"],
  },
  {
    title: "Cloud posture management",
    body: "Continuously checks your cloud accounts for misconfigurations and fixes the risky ones automatically.",
    points: ["AWS, Azure & GCP", "Auto-remediation", "Drift detection"],
  },
  {
    title: "24/7 managed response",
    body: "Our analysts back up your team every hour of every day, and can take action on your behalf when you’re asleep.",
    points: ["15-minute SLA", "Threat hunting", "Incident reports"],
  },
];

export type Plan = {
  name: string;
  audience: string;
  monthly: number; // per protected endpoint
  features: string[];
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Shield",
    audience: "For small teams",
    monthly: 6,
    features: ["Endpoint protection", "Identity alerts", "7-day data retention", "Email support"],
  },
  {
    name: "Sentinel",
    audience: "For security teams",
    monthly: 12,
    features: ["Everything in Shield", "Automatic containment", "Cloud posture checks", "90-day retention", "Slack & Teams alerts"],
    highlight: true,
  },
  {
    name: "Fortress",
    audience: "For enterprises",
    monthly: 22,
    features: ["Everything in Sentinel", "24/7 managed response", "Threat hunting", "1-year retention", "Dedicated advisor"],
  },
];

/** Pricing counter unit and default. */
export const pricingUnit = { singular: "endpoint", plural: "endpoints", default: 50, step: 10, max: 5000 };

export const yearlyDiscount = 0.2; // 20% off when billed yearly

export const faqs = [
  {
    q: "How long does deployment take?",
    a: "Most teams are fully protected in a day. The sensor installs silently through your existing device management tool and cloud connectors use read-only API roles.",
  },
  {
    q: "Will the agent slow down our machines?",
    a: "No. The sensor uses under 1% CPU on average and does heavy analysis in the Cipher cloud, not on the device.",
  },
  {
    q: "Where is our data stored?",
    a: "You choose the region (US, EU or APAC). Data is encrypted in transit and at rest and never used to train models for other customers.",
  },
  {
    q: "Can Cipher replace our current antivirus?",
    a: "Yes. Cipher includes next-generation antivirus, so most customers remove their legacy tool after a short side-by-side trial.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — a 30-day proof of value on up to 100 endpoints, with a security engineer to help you set it up.",
  },
];
