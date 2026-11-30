import {
  ArrowRight,
  BarChart3,
  BellRing,
  CalendarCheck,
  Columns3,
  Inbox,
  PhoneCall,
  Star,
  Upload,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatCurrency } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card, Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

const features = [
  {
    icon: Columns3,
    title: "A pipeline you can see",
    body: "Every deal on one drag-and-drop board, with stage totals and weighted value at the top of each column.",
  },
  {
    icon: BellRing,
    title: "Follow-ups that never slip",
    body: "Pipeline nudges reps when a deal goes quiet and suggests the next step based on its stage.",
  },
  {
    icon: Inbox,
    title: "Inbox and calendar sync",
    body: "Emails and meetings attach to the right contact automatically. No more copy-paste logging.",
  },
  {
    icon: BarChart3,
    title: "Forecasts without spreadsheets",
    body: "See this month’s likely revenue by rep and stage, updated every time a deal moves.",
  },
  {
    icon: PhoneCall,
    title: "Click-to-call and notes",
    body: "Call from the browser, take notes on the deal and set the next task before you hang up.",
  },
  {
    icon: Users,
    title: "Built for small teams",
    body: "Quotas, leaderboards and shared views without the admin overhead of an enterprise CRM.",
  },
];

const steps = [
  { icon: Upload, title: "Import in minutes", body: "Bring contacts and deals from a CSV, HubSpot, Pipedrive or Salesforce." },
  { icon: Columns3, title: "Shape your stages", body: "Rename stages, set probabilities and add the fields your team needs." },
  { icon: CalendarCheck, title: "Sell on schedule", body: "Reps get a daily list of follow-ups, ranked by deal value and urgency." },
];

const results = [
  {
    metric: "+32%",
    label: "more deals closed in Q3",
    quote: "We switched from a spreadsheet and a sticky-note wall. Our first quarter on Pipeline was our best ever.",
    name: "Rachel Owens",
    role: "Sales Lead, Northwind Logistics",
  },
  {
    metric: "6 hrs",
    label: "saved per rep each week",
    quote: "Inbox sync means nobody logs emails by hand anymore. Reps spend that time on calls instead.",
    name: "Jamal Wright",
    role: "Founder, Brightline Media",
  },
  {
    metric: "2 days",
    label: "to fully migrate from Salesforce",
    quote: "Setup took an afternoon, migration took a weekend. Our team actually opens the CRM now.",
    name: "Lina Kovacs",
    role: "Head of Revenue, Vela Health",
  },
];

const integrations = ["Gmail", "Outlook", "Slack", "Zoom", "Google Calendar", "Stripe", "Zapier", "QuickBooks"];

export default function HomePage() {
  return (
    <>
      {/* Hero: split layout with a pipeline board mock */}
      <section className="relative overflow-hidden bg-[linear-gradient(to_bottom,var(--brand-soft),var(--background))]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Badge>
              <Star className="size-3.5 fill-current" aria-hidden="true" /> Rated 4.8 by 2,000+
              sales teams
            </Badge>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/signup" size="lg">
                Start free trial <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/dashboard/deals" size="lg" variant="secondary">
                See the deal board
              </LinkButton>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Free for solo founders · Team plan from $15 per seat
            </p>
          </div>
          <BoardPreview />
        </Container>
      </section>

      {/* Stats strip */}
      <section aria-label="Pipeline in numbers" className="border-y border-border bg-card">
        <Container className="grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4">
          {[
            { v: "2,000+", l: "sales teams" },
            { v: "$1.4B", l: "in deals tracked" },
            { v: "15 min", l: "average setup time" },
            { v: "99.95%", l: "uptime last 12 months" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <p className="text-3xl font-extrabold tracking-tight text-brand">{s.v}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Features: sticky intro beside a two-column list */}
      <section id="features" className="scroll-mt-20 py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Product</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Everything a small team needs to close. Nothing it doesn’t.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Enterprise CRMs are built for admins. Pipeline is built for the people who sell.
            </p>
            <LinkButton href="/dashboard" variant="secondary" className="mt-8">
              Explore the dashboard <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="border-l-2 border-brand pl-5">
                <f.icon className="size-6 text-brand" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works: connected horizontal timeline */}
      <section className="bg-foreground py-24 text-background">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider opacity-70">How it works</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From spreadsheet to forecast in one afternoon
            </h2>
          </div>
          <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute top-6 right-[16%] left-[16%] hidden h-px bg-background/25 md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-brand text-brand-foreground ring-8 ring-foreground">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider opacity-60">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm opacity-75">{s.body}</p>
              </li>
            ))}
          </ol>
          </div>
        </Container>
      </section>

      {/* Results-led testimonials */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Results" title="Small teams, bigger quarters" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {results.map((r) => (
              <Card key={r.name} className="flex flex-col p-6">
                <p className="text-4xl font-extrabold tracking-tight text-brand">{r.metric}</p>
                <p className="text-sm font-medium text-muted-foreground">{r.label}</p>
                <blockquote className="mt-6 flex-1 border-t border-border pt-6 text-pretty">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-brand text-sm font-semibold text-brand-foreground">
                    {r.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{r.name}</span>
                    <span className="block text-sm text-muted-foreground">{r.role}</span>
                  </span>
                </figcaption>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Integrations */}
      <section id="integrations" className="scroll-mt-20 border-y border-border bg-muted/50 py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Integrations</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Works with the tools you already use</h2>
            <p className="mt-4 text-muted-foreground">
              Connect your inbox, calendar and billing in a few clicks, or reach 5,000 more apps
              through Zapier.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {integrations.map((name) => (
              <li
                key={name}
                className="flex h-16 items-center justify-center rounded-xl border border-border bg-card px-2 text-center text-sm font-semibold"
              >
                {name}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Fair per-seat pricing"
            description="Free for solo sellers. Pay only for active reps as your team grows."
            className="mb-10"
          />
          <PricingTable />
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-muted/50 py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Common questions from sales teams" className="mb-12" />
          <Faq />
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-brand px-6 py-12 text-brand-foreground sm:px-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-balance">
                Your next closed deal is already in your inbox.
              </h2>
              <p className="mt-3 max-w-xl text-lg opacity-90">
                Set up {siteConfig.name} in 15 minutes. Free for 14 days, no credit card.
              </p>
            </div>
            <LinkButton
              href="/signup"
              size="lg"
              variant="secondary"
              className="shrink-0 border-transparent bg-white text-gray-900 hover:bg-white/90"
            >
              Start free trial <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}

/** HTML mock of the deal board, so the hero needs no image assets. */
function BoardPreview() {
  const columns = [
    {
      stage: "Qualified",
      cards: [
        { company: "Greenleaf Foods", value: 32000, owner: "MR" },
        { company: "Cobalt Robotics", value: 46500, owner: "TB" },
      ],
    },
    {
      stage: "Proposal",
      cards: [
        { company: "Kite Payments", value: 54000, owner: "PN" },
        { company: "Fieldstone Realty", value: 28700, owner: "MR" },
      ],
    },
    {
      stage: "Won",
      cards: [
        { company: "Vela Health", value: 54800, owner: "PN" },
        { company: "Orbit Labs", value: 19200, owner: "MR" },
      ],
    },
  ];
  return (
    <div className="relative min-w-0" aria-hidden="true">
      <div className="rounded-2xl border border-border bg-card p-3 shadow-2xl shadow-brand/15 sm:p-4">
        <div className="flex items-center justify-between gap-2 px-1 pb-3">
          <p className="text-sm font-semibold">Q4 New business</p>
          <p className="text-xs text-muted-foreground">
            Forecast <span className="font-semibold text-foreground">$235,200</span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {columns.map((col, i) => (
            <div
              key={col.stage}
              className={i === 2 ? "hidden rounded-xl bg-muted p-2 sm:block" : "rounded-xl bg-muted p-2"}
            >
              <div className="flex items-center justify-between px-1 pb-2 text-xs">
                <span className="font-semibold">{col.stage}</span>
                <span className="text-muted-foreground">{col.cards.length}</span>
              </div>
              <div className="space-y-2">
                {col.cards.map((c) => (
                  <div key={c.company} className="rounded-lg border border-border bg-card p-2.5">
                    <p className="truncate text-xs font-semibold">{c.company}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-medium text-brand">{formatCurrency(c.value)}</span>
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand-soft text-[9px] font-bold text-brand">
                        {c.owner}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-6 -left-2 hidden w-56 rounded-xl border border-border bg-card p-4 shadow-xl sm:block">
        <p className="text-xs text-muted-foreground">Won this month</p>
        <p className="mt-1 text-2xl font-extrabold tracking-tight">$86,450</p>
        <div className="mt-2 h-1.5 rounded-full bg-muted">
          <div className="h-1.5 w-4/5 rounded-full bg-success" />
        </div>
        <p className="mt-1.5 text-xs text-success">81% of monthly quota</p>
      </div>
    </div>
  );
}
