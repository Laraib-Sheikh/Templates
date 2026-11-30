import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  Dumbbell,
  Globe,
  GraduationCap,
  HeartPulse,
  MessageSquareText,
  RefreshCw,
  Scissors,
  Sparkles,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card, Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

const industries = [
  { icon: Scissors, label: "Hair & beauty salons" },
  { icon: Sparkles, label: "Spas & nail studios" },
  { icon: GraduationCap, label: "Coaches & tutors" },
  { icon: Stethoscope, label: "Clinics & therapists" },
  { icon: Dumbbell, label: "Personal trainers" },
  { icon: HeartPulse, label: "Wellness & massage" },
];

const extras = [
  { icon: RefreshCw, title: "Two-way calendar sync", body: "Google and Outlook events block slots automatically." },
  { icon: Users, title: "Staff calendars", body: "Give every team member their own hours and services." },
  { icon: Globe, title: "Time zones handled", body: "Remote sessions show in each client’s local time." },
  { icon: MessageSquareText, title: "Intake forms", body: "Collect allergies, goals or notes before the visit." },
];

const stats = [
  { value: "38%", label: "fewer no-shows with SMS reminders" },
  { value: "6 hrs", label: "saved each week on phone and DM booking" },
  { value: "2.4M", label: "appointments booked through Bookly" },
  { value: "4.9/5", label: "average rating from 3,100 reviews" },
];

const testimonials = [
  {
    quote:
      "Half our bookings now come in after 9 PM, when nobody is at the front desk. The deposit option alone paid for the subscription in the first week.",
    name: "Rosa Delgado",
    role: "Owner, Studio Rosa Hair",
    featured: true,
  },
  {
    quote:
      "My clients book their next session right after a call. I stopped juggling three calendars and a spreadsheet.",
    name: "Daniel Okoye",
    role: "Career coach",
  },
  {
    quote:
      "Intake forms arrive before patients walk in, so our physios start on time. Reception finally has a quiet morning.",
    name: "Dr. Hannah Wu",
    role: "Clinic lead, Motion Physio",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: split layout with a live booking mock */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 -z-10 size-[32rem] rounded-full bg-brand/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-64 -left-40 -z-10 size-96 rounded-full bg-accent/15 blur-3xl"
        />
        <Container className="grid items-center gap-14 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Badge>
              <CalendarCheck className="size-3.5" aria-hidden="true" /> Online booking that pays for
              itself
            </Badge>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/signup" size="lg">
                Create your booking page <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/book" size="lg" variant="secondary">
                Try it as a client
              </LinkButton>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2" aria-hidden="true">
                {["RD", "DO", "HW", "JM"].map((i, idx) => (
                  <span
                    key={i}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full border-2 border-background text-xs font-semibold",
                      idx % 2 ? "bg-accent/30 text-foreground" : "bg-brand-soft text-brand",
                    )}
                  >
                    {i}
                  </span>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex gap-0.5 text-accent" aria-label="Rated 4.9 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-0.5 text-muted-foreground">Loved by 12,000+ service businesses</p>
              </div>
            </div>
          </div>

          <BookingMock />
        </Container>
      </section>

      {/* Industries */}
      <section id="industries" className="scroll-mt-20 border-y border-border bg-muted/50 py-12">
        <Container>
          <p className="text-center text-sm font-medium text-muted-foreground">
            Built for businesses that run on appointments
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {industries.map((i) => (
              <li
                key={i.label}
                className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-sm"
              >
                <i.icon className="size-4 text-brand" aria-hidden="true" />
                {i.label}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Features: alternating rows */}
      <section id="features" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title="Your front desk, on autopilot"
            description="From the first click to the follow-up review, every step of the appointment runs without a phone call."
          />

          <div className="mt-20 space-y-24">
            <FeatureRow
              icon={CalendarDays}
              eyebrow="Booking page"
              title="Clients book themselves, any hour of the day"
              body="Share one link on Instagram, Google or your website. Clients see live availability, pick a service and a staff member, and get an instant confirmation."
              points={["Only real open slots are shown", "Buffers between appointments", "Embeddable on any site"]}
              mock={<SlotsMock />}
            />
            <FeatureRow
              reverse
              icon={BellRing}
              eyebrow="Reminders"
              title="Reminders that clients actually read"
              body="Automatic SMS and email reminders go out 24 hours and 2 hours before each visit, with one-tap confirm and reschedule links."
              points={["Custom message templates", "Two-way SMS replies", "Review requests after the visit"]}
              mock={<SmsMock />}
            />
            <FeatureRow
              icon={CreditCard}
              eyebrow="Payments"
              title="Deposits that make no-shows rare"
              body="Ask for a deposit or full prepayment on high-value services. Cards are saved securely, and cancellation fees apply themselves."
              points={["Per-service deposit rules", "Card on file", "Payouts every two days"]}
              mock={<PaymentMock />}
            />
          </div>

          <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((e) => (
              <div key={e.title} className="rounded-2xl border border-border p-5">
                <e.icon className="size-5 text-brand" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{e.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats band */}
      <section className="bg-foreground py-16 text-background">
        <Container>
          <dl className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mx-auto mt-2 max-w-[16rem] text-sm opacity-75">{s.label}</dt>
                <dd className="text-4xl font-extrabold tracking-tight sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Testimonials: one featured, two compact */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Stories" title="Busy calendars, quieter phones" />
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {testimonials
              .filter((t) => t.featured)
              .map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col justify-between rounded-3xl bg-brand p-8 text-brand-foreground sm:p-10"
                >
                  <blockquote className="text-xl font-semibold leading-snug text-balance sm:text-2xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-8">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm opacity-80">{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            <div className="grid gap-6">
              {testimonials
                .filter((t) => !t.featured)
                .map((t) => (
                  <Card key={t.name} className="rounded-3xl p-6">
                    <figure>
                      <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <blockquote className="mt-3 text-pretty">“{t.quote}”</blockquote>
                      <figcaption className="mt-4 text-sm">
                        <span className="font-semibold">{t.name}</span>
                        <span className="text-muted-foreground"> · {t.role}</span>
                      </figcaption>
                    </figure>
                  </Card>
                ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 bg-muted/50 py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Less than one missed appointment a month"
            description="Start free with one calendar. Upgrade when your team grows."
            className="mb-10"
          />
          <PricingTable />
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions from salon and studio owners" className="mb-12" />
          <Faq />
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="grid items-center gap-8 rounded-3xl border border-border bg-brand-soft px-6 py-12 sm:px-12 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                Your booking page can be live in 10 minutes
              </h2>
              <p className="mt-3 max-w-xl text-lg text-muted-foreground">
                Add your services, set your hours and share the link. {siteConfig.name} handles the rest.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <LinkButton href="/signup" size="lg">
                Start free <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/book" size="lg" variant="secondary">
                See the booking flow
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function FeatureRow({
  icon: Icon,
  eyebrow,
  title,
  body,
  points,
  mock,
  reverse,
}: {
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  mock: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={cn(reverse && "lg:order-2")}>
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
          <Icon className="size-4" aria-hidden="true" /> {eyebrow}
        </p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">{title}</h3>
        <p className="mt-4 text-muted-foreground text-pretty">{body}</p>
        <ul className="mt-6 space-y-2">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm">
              <span className="flex size-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn("rounded-3xl bg-muted/70 p-4 sm:p-8", reverse && "lg:order-1")} aria-hidden="true">
        {mock}
      </div>
    </div>
  );
}

/** Hero mock: a client-facing booking card with a floating "new booking" toast. */
function BookingMock() {
  const days = [
    { d: "Mon", n: 23 },
    { d: "Tue", n: 24 },
    { d: "Wed", n: 25 },
    { d: "Thu", n: 26 },
    { d: "Fri", n: 27 },
  ];
  const slots = ["9:00", "10:30", "11:15", "1:00", "2:30", "4:00"];
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="rounded-[2rem] border border-border bg-card p-5 shadow-2xl shadow-brand/15 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <Scissors className="size-5" />
          </span>
          <div>
            <p className="font-semibold">Luma Hair Studio</p>
            <p className="text-xs text-muted-foreground">Book with Maya · 4.9 ★ (312)</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-brand/30 bg-brand-soft/60 p-3">
          <p className="text-sm font-semibold">Women’s cut & blow-dry</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="size-3.5" /> 60 min · $65
          </p>
        </div>

        <p className="mt-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          November 2026
        </p>
        <div className="mt-2 grid grid-cols-5 gap-2">
          {days.map((day) => (
            <div
              key={day.n}
              className={cn(
                "rounded-xl border py-2 text-center",
                day.n === 25
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border text-foreground",
              )}
            >
              <p className="text-[11px] opacity-75">{day.d}</p>
              <p className="text-sm font-semibold">{day.n}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {slots.map((s) => (
            <span
              key={s}
              className={cn(
                "rounded-full border py-1.5 text-center text-xs font-medium",
                s === "2:30"
                  ? "border-brand bg-brand-soft text-brand"
                  : s === "11:15"
                    ? "border-border text-muted-foreground/50 line-through"
                    : "border-border",
              )}
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-5 flex h-11 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground">
          Book Wed 25 at 2:30 PM
        </div>
      </div>

      <div className="absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:-left-10">
        <span className="flex size-9 items-center justify-center rounded-full bg-success/15 text-success">
          <CalendarCheck className="size-4.5" />
        </span>
        <div className="text-xs">
          <p className="font-semibold">New booking</p>
          <p className="text-muted-foreground">Ana · Balayage · Thu 9:00</p>
        </div>
      </div>
    </div>
  );
}

function SlotsMock() {
  const rows = [
    { time: "9:00", name: "Ana S.", service: "Balayage", tone: "bg-amber-200/70 dark:bg-amber-400/20" },
    { time: "10:30", name: "Open slot", service: "Bookable online", tone: "" },
    { time: "11:30", name: "Priya S.", service: "Root touch-up", tone: "bg-violet-200/70 dark:bg-violet-400/20" },
    { time: "1:00", name: "Open slot", service: "Bookable online", tone: "" },
  ];
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Wednesday, Nov 25</p>
        <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs font-medium text-success">
          2 slots left
        </span>
      </div>
      <ul className="mt-4 space-y-2">
        {rows.map((r) => (
          <li key={r.time} className="flex items-center gap-3">
            <span className="w-11 shrink-0 text-xs text-muted-foreground tabular-nums">{r.time}</span>
            <span
              className={cn(
                "flex-1 rounded-xl px-3 py-2 text-sm",
                r.tone || "border border-dashed border-brand/50 text-brand",
              )}
            >
              <span className="font-medium">{r.name}</span>
              <span className="block text-xs opacity-75">{r.service}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SmsMock() {
  return (
    <div className="mx-auto max-w-sm space-y-3 rounded-2xl border border-border bg-card p-4 shadow-lg">
      <p className="text-center text-xs text-muted-foreground">Today 9:41 AM</p>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-muted px-4 py-3 text-sm">
        Hi Chloe! Reminder: Women’s cut with Maya tomorrow at 2:00 PM at Luma Hair Studio. Reply C to
        confirm or tap to reschedule.
      </div>
      <div className="ml-auto max-w-[40%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-right text-sm text-brand-foreground">
        C
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-muted px-4 py-3 text-sm">
        You’re confirmed. See you tomorrow!
      </div>
    </div>
  );
}

function PaymentMock() {
  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-border bg-card p-5 shadow-lg">
      <p className="text-sm font-semibold">Balayage with Theo</p>
      <p className="text-xs text-muted-foreground">Thu, Nov 26 · 12:00 PM · 3 h</p>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Service total</dt>
          <dd className="tabular-nums">$210.00</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Due today (deposit)</dt>
          <dd className="font-semibold tabular-nums">$50.00</dd>
        </div>
        <div className="flex justify-between border-t border-border pt-2">
          <dt className="text-muted-foreground">Pay at the salon</dt>
          <dd className="tabular-nums">$160.00</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm">
        <CreditCard className="size-4 text-muted-foreground" /> •••• 4242
        <span className="ml-auto text-xs text-success">Saved</span>
      </div>
      <div className="mt-4 flex h-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground">
        Pay $50 deposit
      </div>
    </div>
  );
}
