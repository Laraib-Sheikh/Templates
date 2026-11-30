import {
  ArrowRight,
  BellRing,
  Calculator,
  Check,
  CircleCheck,
  FileSpreadsheet,
  Globe,
  Landmark,
  ScanLine,
  ShieldCheck,
  Star,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Card, Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

const trust = [
  { icon: ShieldCheck, label: "Bank-level encryption" },
  { icon: Landmark, label: "Card & bank payments" },
  { icon: Globe, label: "130+ currencies" },
  { icon: FileSpreadsheet, label: "CSV & PDF exports" },
];

const stats = [
  { value: "11 days", label: "faster average payment" },
  { value: "$2.4B", label: "invoiced by our customers" },
  { value: "6 hrs", label: "saved on bookkeeping each month" },
  { value: "38,000+", label: "freelancers and small businesses" },
];

const features = [
  {
    eyebrow: "Invoicing",
    title: "Invoices that get paid, not filed away",
    body: "Build a branded invoice in under a minute, add a payment link and let Ledgerly chase late payers for you with polite, automatic reminders.",
    points: ["Recurring invoices for retainers", "Card and bank transfer payments", "Automatic reminders and late fees"],
    mock: <InvoiceRowsMock />,
  },
  {
    eyebrow: "Expenses",
    title: "Snap a receipt. That’s the bookkeeping.",
    body: "Photograph a receipt or forward the email. Ledgerly reads the merchant, amount and tax, then files it in the right category.",
    points: ["Receipt scanning and email forwarding", "Budgets per category", "Mileage and per-diem tracking"],
    mock: <ReceiptMock />,
  },
  {
    eyebrow: "Reports",
    title: "Know your real profit, every single day",
    body: "Profit and loss, cash flow and tax estimates update as money moves. Share a read-only view with your accountant when it’s time to file.",
    points: ["Profit & loss and cash flow", "Quarterly tax estimates", "Free accountant access"],
    mock: <ProfitMock />,
  },
];

const testimonials = [
  {
    quote: "Clients pay through the link on the invoice, usually the same week. I stopped sending awkward follow-up emails entirely.",
    name: "Grace Adeyemi",
    role: "Freelance brand designer",
    result: "Paid 3× faster",
  },
  {
    quote: "Our two-person bakery finally knows which months are profitable. The expense categories alone changed how we buy flour.",
    name: "Ellie & Tom Chen",
    role: "Owners, Brightside Bakery",
    result: "+18% margin",
  },
  {
    quote: "Tax season used to be a shoebox of receipts. Now I send my accountant one link and I’m done in an afternoon.",
    name: "Marco Bianchi",
    role: "Independent software consultant",
    result: "6 hrs saved / month",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero — copy left, invoice document on a tinted panel right */}
      <section className="overflow-hidden">
        <Container className="grid items-center gap-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 text-sm font-medium">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              For freelancers and small businesses
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/signup" size="lg">
                Send your first invoice <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/dashboard" size="lg" variant="secondary">
                Explore the demo
              </LinkButton>
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {["Free for your first 3 clients", "No credit card required", "Cancel anytime", "Export everything, always"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="size-4 text-brand" aria-hidden="true" /> {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <InvoicePreview />
        </Container>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-card">
        <Container>
          <ul className="grid grid-cols-2 divide-border py-6 text-sm font-medium lg:grid-cols-4 lg:divide-x">
            {trust.map((t) => (
              <li key={t.label} className="flex items-center justify-center gap-2 px-2 py-2 text-center">
                <t.icon className="size-5 shrink-0 text-brand" aria-hidden="true" />
                {t.label}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Features — alternating rows */}
      <section id="features" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title="All the money admin, none of the spreadsheets"
            description="Three tools that work together, so every invoice and receipt lands in the right place."
          />
          <div className="mt-20 space-y-24">
            {features.map((f, i) => (
              <div key={f.eyebrow} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={cn(i % 2 === 1 && "lg:order-2")}>
                  <p className="text-sm font-semibold text-accent">{f.eyebrow}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                    {f.title}
                  </h3>
                  <p className="mt-4 text-muted-foreground text-pretty">{f.body}</p>
                  <ul className="mt-6 space-y-3 text-sm">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-center gap-3">
                        <span className="flex size-5 items-center justify-center rounded bg-brand-soft text-brand">
                          <Check className="size-3.5" aria-hidden="true" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={cn(
                    "rounded-xl border border-border bg-muted/60 p-4 sm:p-8",
                    i % 2 === 1 && "lg:order-1",
                  )}
                  aria-hidden="true"
                >
                  {f.mock}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats band */}
      <section className="bg-brand text-brand-foreground">
        <Container className="py-16">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col border-l-2 border-current/25 pl-4">
                <dt className="text-sm opacity-80">{s.label}</dt>
                <dd className="order-first text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Customers" title="Small businesses, healthier books" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="rounded-md bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
                    {t.result}
                  </span>
                </div>
                <blockquote className="mt-4 flex-1 text-pretty">“{t.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-sm text-muted-foreground">{t.role}</span>
                </figcaption>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 bg-muted/50 py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Less than one late invoice a year"
            description="Start free with up to three clients. Upgrade when your business grows."
            className="mb-10"
          />
          <PricingTable />
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions about Ledgerly" className="mb-12" />
          <Faq />
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="grid items-center gap-8 rounded-xl border border-border bg-card p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-balance">
                Get paid for the work you’ve already done
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Set up your business in five minutes and send a branded invoice today. Your first
                three clients are free, forever.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/signup" size="lg">
                Start free <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/contact" size="lg" variant="secondary">
                Talk to us
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/** HTML/CSS invoice document mock, so the hero needs no image assets. */
function InvoicePreview() {
  const lines = [
    { item: "Brand strategy workshop", qty: "1", amount: "$1,200.00" },
    { item: "Logo design & variations", qty: "1", amount: "$2,400.00" },
    { item: "Brand guidelines (PDF)", qty: "1", amount: "$600.00" },
  ];
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-2xl bg-brand-soft sm:translate-x-8 sm:translate-y-8" />
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Invoice</p>
            <p className="mt-1 font-mono text-sm font-semibold">INV-0424</p>
          </div>
          <span className="rotate-[-8deg] rounded-md border-2 border-success px-2.5 py-0.5 text-sm font-bold tracking-widest text-success uppercase">
            Paid
          </span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-muted-foreground">Billed to</p>
            <p className="mt-1 font-semibold">Lumen Architects</p>
            <p className="text-muted-foreground">Rosa Lindgren</p>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground">Due date</p>
            <p className="mt-1 font-semibold">Dec 25, 2026</p>
            <p className="text-muted-foreground">Net 30</p>
          </div>
        </div>
        <table className="mt-6 w-full text-xs">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="pb-2 font-medium">Item</th>
              <th className="hidden pb-2 text-right font-medium sm:table-cell">Qty</th>
              <th className="pb-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.item} className="border-b border-border/60">
                <td className="py-2.5">{l.item}</td>
                <td className="hidden py-2.5 text-right sm:table-cell">{l.qty}</td>
                <td className="py-2.5 text-right">{l.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 ml-auto w-full max-w-52 space-y-1.5 text-xs">
          <p className="flex justify-between text-muted-foreground">
            <span>Subtotal</span> <span>$4,200.00</span>
          </p>
          <p className="flex justify-between text-muted-foreground">
            <span>Tax (0%)</span> <span>$0.00</span>
          </p>
          <p className="flex justify-between border-t border-border pt-1.5 text-sm font-semibold">
            <span>Total</span> <span>$4,200.00</span>
          </p>
        </div>
      </div>

      {/* Floating payment notice */}
      <div className="absolute -top-5 -right-2 flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 shadow-lg sm:-right-6">
        <span className="flex size-8 items-center justify-center rounded-md bg-success/15 text-success">
          <CircleCheck className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-semibold">Payment received</p>
          <p className="text-success">+$4,200.00</p>
        </div>
      </div>

      {/* Floating reminder */}
      <div className="absolute -bottom-7 left-3 hidden items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 shadow-lg sm:flex">
        <span className="flex size-8 items-center justify-center rounded-md bg-accent-soft text-accent">
          <BellRing className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-semibold">Reminder scheduled</p>
          <p className="text-muted-foreground">INV-0417 · 3 days overdue</p>
        </div>
      </div>
    </div>
  );
}

function InvoiceRowsMock() {
  const rows = [
    { client: "Harbor & Co.", amount: "$3,200.00", status: "Paid", tone: "bg-success/10 text-success" },
    { client: "Brightside Bakery", amount: "$1,450.00", status: "Pending", tone: "bg-warning/10 text-warning" },
    { client: "Northwind Legal", amount: "$2,800.00", status: "Overdue", tone: "bg-danger/10 text-danger" },
  ];
  return (
    <div className="rounded-lg border border-border bg-card shadow-sm">
      {rows.map((r) => (
        <div key={r.client} className="flex items-center gap-3 border-b border-border px-4 py-3 text-sm last:border-0">
          <span className="min-w-0 flex-1 truncate font-medium">{r.client}</span>
          <span className={cn("rounded px-2 py-0.5 text-xs font-medium", r.tone)}>{r.status}</span>
          <span className="w-24 text-right font-semibold">{r.amount}</span>
        </div>
      ))}
    </div>
  );
}

function ReceiptMock() {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-stretch">
      <div className="w-48 shrink-0 rounded-md border border-dashed border-border bg-card p-4 font-mono text-[11px] shadow-sm">
        <p className="text-center font-bold">PIXEL CAMERA SUPPLY</p>
        <p className="mt-1 text-center text-muted-foreground">Nov 20, 2026 · 14:32</p>
        <div className="my-3 border-t border-dashed border-border" />
        <p className="flex justify-between"><span>Lens 35mm</span><span>829.00</span></p>
        <p className="flex justify-between"><span>Cleaning kit</span><span>70.00</span></p>
        <div className="my-3 border-t border-dashed border-border" />
        <p className="flex justify-between font-bold"><span>TOTAL</span><span>899.00</span></p>
      </div>
      <div className="flex w-full flex-col justify-center gap-2 text-sm">
        <p className="flex items-center gap-2 text-xs font-semibold text-brand">
          <ScanLine className="size-4" /> Read automatically
        </p>
        {[
          ["Merchant", "Pixel Camera Supply"],
          ["Category", "Equipment"],
          ["Amount", "$899.00"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between rounded-md border border-border bg-card px-3 py-2">
            <span className="text-muted-foreground">{k}</span>
            <span className="font-medium">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfitMock() {
  const months = [
    { m: "Jul", inc: 82, exp: 25 },
    { m: "Aug", inc: 79, exp: 23 },
    { m: "Sep", inc: 87, exp: 28 },
    { m: "Oct", inc: 89, exp: 27 },
    { m: "Nov", inc: 100, exp: 25 },
  ];
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Net profit · November</p>
          <p className="mt-1 text-2xl font-semibold">$18,542.00</p>
        </div>
        <span className="flex items-center gap-1 rounded bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
          <Calculator className="size-3" /> Tax set aside: $4,635
        </span>
      </div>
      <div className="mt-6 flex h-32 items-end gap-3">
        {months.map((d) => (
          <div key={d.m} className="flex h-full flex-1 flex-col items-center gap-1">
            <div className="flex w-full flex-1 items-end justify-center gap-1">
              <span className="w-1/3 rounded-t-sm bg-brand" style={{ height: `${d.inc}%` }} />
              <span className="w-1/3 rounded-t-sm bg-accent" style={{ height: `${d.exp}%` }} />
            </div>
            <span className="text-[11px] text-muted-foreground">{d.m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
