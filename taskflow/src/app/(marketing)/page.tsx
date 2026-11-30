import {
  ArrowRight,
  BellRing,
  CalendarClock,
  CircleCheck,
  Coffee,
  Earth,
  FileText,
  GitBranch,
  MessageSquare,
  Paperclip,
  Sparkles,
  Star,
  Video,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card, Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

const heroAvatars = [
  { initials: "HS", color: "bg-amber-500" },
  { initials: "TH", color: "bg-pink-500" },
  { initials: "LB", color: "bg-emerald-500" },
  { initials: "PN", color: "bg-sky-500" },
];

const stats = [
  { value: "38%", label: "fewer status meetings" },
  { value: "4,000+", label: "remote teams on board" },
  { value: "11", label: "time zones on the average team" },
  { value: "4.9/5", label: "average review rating" },
];

const companies = ["Orbitly", "Driftwood", "Kinfolk Labs", "Northstar", "Paperplane", "Wavelength"];

const handoffs = [
  {
    city: "Tokyo",
    time: "09:00",
    who: "Hana",
    color: "bg-amber-500",
    title: "Design lands",
    body: "Hana drops new screens on the card and tags the next owner. No meeting needed.",
  },
  {
    city: "Berlin",
    time: "09:00",
    who: "Lukas",
    color: "bg-emerald-500",
    title: "Build picks up",
    body: "Lukas wakes up to a clear brief, a linked branch and context in the comments.",
  },
  {
    city: "Buenos Aires",
    time: "09:00",
    who: "Tomás",
    color: "bg-pink-500",
    title: "Review and ship",
    body: "Tomás reviews, moves the card to Done and the async standup writes itself.",
  },
];

const testimonials = [
  {
    quote:
      "We killed our daily standup call in the first week. The async check-ins give us more signal in five minutes of reading than thirty minutes of talking ever did.",
    name: "Daniela Ruiz",
    role: "Head of Engineering, Orbitly",
    team: "42 people · 9 time zones",
  },
  {
    quote: "The board is the first thing our designers open every morning. It just feels friendly.",
    name: "Kwame Mensah",
    role: "Design Lead, Kinfolk Labs",
    team: "12 people · 4 time zones",
  },
  {
    quote: "Workload view caught two burnouts before they happened. That alone paid for it.",
    name: "Sofia Lindqvist",
    role: "COO, Paperplane",
    team: "27 people · 6 time zones",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero — split layout with a live board mock */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 -z-10 size-[40rem] rounded-full bg-brand/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-60 -left-40 -z-10 size-[28rem] rounded-full bg-accent/10 blur-3xl"
        />
        <Container className="grid items-center gap-14 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Badge>
              <Sparkles className="size-3.5" aria-hidden="true" /> New: async standups
            </Badge>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/signup" size="lg">
                Start free <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/dashboard/board" size="lg" variant="secondary">
                Try the live board
              </LinkButton>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2" aria-hidden="true">
                {heroAvatars.map((a) => (
                  <span
                    key={a.initials}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full text-[11px] font-semibold text-white ring-2 ring-background",
                      a.color,
                    )}
                  >
                    {a.initials}
                  </span>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">4,000+ teams</span> plan their week
                in {siteConfig.name}
              </p>
            </div>
          </div>

          <BoardPreview />
        </Container>
      </section>

      {/* Stats band */}
      <section className="border-y border-border bg-muted/50">
        <Container className="py-10">
          <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
                  {s.value}
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-center text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Trusted by distributed teams at
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {companies.map((c) => (
              <li key={c} className="text-base font-bold text-muted-foreground/70">
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Features — bento grid */}
      <section id="features" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title="One calm place for work that never sleeps"
            description="Boards, check-ins and workload views designed for teams who rarely share an office — or an hour."
          />
          <div className="mt-16 grid gap-4 md:grid-cols-6">
            {/* Boards */}
            <Card className="p-6 md:col-span-4">
              <FeatureTitle icon={Workflow} title="Boards that flow">
                Drag-free, keyboard-friendly kanban with swimlanes, priorities and WIP limits. Move a
                card and everyone who cares is told — nobody else.
              </FeatureTitle>
              <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden="true">
                {[
                  { title: "To do", cards: ["Pricing FAQ", "Empty states"] },
                  { title: "Doing", cards: ["Sample project", "Offline sync"] },
                  { title: "Done", cards: ["Rate limits"] },
                ].map((col) => (
                  <div key={col.title} className="rounded-xl bg-muted p-2">
                    <p className="px-1 text-[11px] font-semibold text-muted-foreground">{col.title}</p>
                    <div className="mt-2 space-y-1.5">
                      {col.cards.map((c) => (
                        <div
                          key={c}
                          className="truncate rounded-lg border border-border bg-card px-2 py-1.5 text-[11px] font-medium"
                        >
                          {c}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Async standups */}
            <Card className="p-6 md:col-span-2">
              <FeatureTitle icon={Coffee} title="Async standups">
                Three questions, answered whenever your morning starts. Summaries land in one feed.
              </FeatureTitle>
              <div className="mt-6 space-y-2" aria-hidden="true">
                <div className="rounded-xl rounded-tl-sm bg-brand-soft px-3 py-2 text-xs text-brand">
                  Yesterday: shipped onboarding copy ✓
                </div>
                <div className="ml-6 rounded-xl rounded-tr-sm bg-muted px-3 py-2 text-xs">
                  Today: QA on push notifications
                </div>
              </div>
            </Card>

            {/* Time zones */}
            <Card className="p-6 md:col-span-2">
              <FeatureTitle icon={Earth} title="Time-zone aware">
                Due dates in everyone’s local time, and a team strip that shows who’s awake.
              </FeatureTitle>
              <ul className="mt-6 space-y-2 text-xs" aria-hidden="true">
                {[
                  { city: "Tokyo", time: "17:00", on: false },
                  { city: "Berlin", time: "09:00", on: true },
                  { city: "Toronto", time: "03:00", on: false },
                ].map((z) => (
                  <li key={z.city} className="flex items-center justify-between rounded-lg bg-muted px-3 py-2">
                    <span className="flex items-center gap-2">
                      <span className={cn("size-2 rounded-full", z.on ? "bg-success" : "bg-muted-foreground/40")} />
                      {z.city}
                    </span>
                    <span className="font-mono text-muted-foreground">{z.time}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Workload */}
            <Card className="p-6 md:col-span-2">
              <FeatureTitle icon={BellRing} title="Workload you can see">
                Spot overloaded teammates before deadlines slip, then rebalance in one click.
              </FeatureTitle>
              <div className="mt-6 space-y-2.5" aria-hidden="true">
                {[90, 55, 70, 35].map((w, i) => (
                  <div key={i} className="h-2.5 rounded-full bg-muted">
                    <div
                      className={cn("h-2.5 rounded-full", w > 80 ? "bg-accent" : "bg-brand")}
                      style={{ width: `${w}%` }}
                    />
                  </div>
                ))}
              </div>
            </Card>

            {/* Integrations */}
            <Card className="p-6 md:col-span-2">
              <FeatureTitle icon={Zap} title="Plugs into your stack">
                Link branches, files, calls and docs to any card. Updates flow both ways.
              </FeatureTitle>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Integration types">
                {[
                  { icon: MessageSquare, label: "Chat" },
                  { icon: GitBranch, label: "Git" },
                  { icon: Video, label: "Video" },
                  { icon: FileText, label: "Docs" },
                  { icon: CalendarClock, label: "Calendar" },
                ].map((i) => (
                  <li
                    key={i.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium"
                  >
                    <i.icon className="size-3.5 text-brand" aria-hidden="true" />
                    {i.label}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      {/* Workflow — follow-the-sun handoffs */}
      <section id="workflow" className="scroll-mt-20 bg-muted/50 py-24">
        <Container>
          <SectionHeading
            eyebrow="Follow the sun"
            title="Work keeps moving while you sleep"
            description="Clear owners and tidy handoffs mean a task can travel around the world in a day."
          />
          <ol className="relative mt-16 grid gap-6 md:grid-cols-3">
            <span
              aria-hidden="true"
              className="absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-linear-to-r from-amber-400 via-emerald-400 to-pink-400 md:block"
            />
            {handoffs.map((h) => (
              <li key={h.city} className="relative text-center">
                <span
                  className={cn(
                    "mx-auto flex size-14 items-center justify-center rounded-full text-sm font-bold text-white ring-8 ring-muted",
                    h.color,
                  )}
                  aria-hidden="true"
                >
                  {h.who[0]}
                </span>
                <p className="mt-5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  {h.city} · {h.time}
                </p>
                <h3 className="mt-2 text-lg font-bold">{h.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{h.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Testimonials — one featured, two compact */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Customers" title="Remote teams, finally in sync" />
          <div className="mt-16 grid gap-4 lg:grid-cols-5">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={cn(
                  "flex flex-col rounded-3xl border p-8",
                  i === 0
                    ? "border-transparent bg-brand text-brand-foreground lg:col-span-3 lg:row-span-2"
                    : "border-border bg-card lg:col-span-2",
                )}
              >
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={cn("size-4 fill-current", i === 0 ? "" : "text-amber-500")}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote
                  className={cn(
                    "mt-5 flex-1 text-pretty",
                    i === 0 ? "text-2xl leading-snug font-semibold" : "text-base",
                  )}
                >
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold">{t.name}</span>
                  <span className={cn("block text-sm", i === 0 ? "opacity-80" : "text-muted-foreground")}>
                    {t.role}
                  </span>
                  <span
                    className={cn(
                      "mt-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                      i === 0 ? "bg-white/15" : "bg-brand-soft text-brand",
                    )}
                  >
                    {t.team}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 bg-muted/50 py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Fair, per-member pricing"
            description="Start free with up to five teammates. Guests and viewers never cost a thing."
            className="mb-10"
          />
          <PricingTable />
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions, answered" className="mb-12" />
          <Faq />
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-brand to-accent px-6 py-16 text-center text-white sm:px-16">
            <div
              aria-hidden="true"
              className="absolute -top-20 -left-20 size-72 rounded-full bg-white/10 blur-2xl"
            />
            <h2 className="relative text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Give your team a calmer week
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/90">
              Set up your first board in under two minutes. Import from your old tool whenever
              you’re ready.
            </p>
            <LinkButton
              href="/signup"
              size="lg"
              variant="secondary"
              className="relative mt-8 border-transparent bg-white text-gray-900 hover:bg-white/90"
            >
              Create a free workspace <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}

function FeatureTitle({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{children}</p>
    </>
  );
}

/** HTML/CSS mock of the TaskFlow board, so the hero needs no image assets. */
function BoardPreview() {
  const cols = [
    {
      title: "To do",
      dot: "bg-muted-foreground/60",
      cards: [
        { tag: "Design", tagColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300", title: "Onboarding empty states", who: "HS", color: "bg-amber-500" },
        { tag: "Docs", tagColor: "bg-sky-500/15 text-sky-700 dark:text-sky-300", title: "API quick-start guide", who: "PN", color: "bg-sky-500" },
      ],
    },
    {
      title: "In progress",
      dot: "bg-brand",
      cards: [
        { tag: "Mobile", tagColor: "bg-pink-500/15 text-pink-700 dark:text-pink-300", title: "Offline sync conflicts", who: "TH", color: "bg-pink-500", progress: 60 },
        { tag: "Backend", tagColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300", title: "Webhook retries", who: "LB", color: "bg-emerald-500" },
      ],
    },
    {
      title: "Done",
      dot: "bg-success",
      cards: [
        { tag: "Launch", tagColor: "bg-brand-soft text-brand", title: "Pricing page hero", who: "MO", color: "bg-violet-500", done: true },
      ],
    },
  ];

  return (
    <div className="relative" aria-hidden="true">
      <div className="rounded-3xl border border-border bg-card p-3 shadow-2xl shadow-brand/15 sm:p-4">
        <div className="flex items-center justify-between px-1 pb-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-brand" />
            <span className="text-sm font-bold">Sprint 24</span>
            <span className="hidden text-xs text-muted-foreground sm:inline">Nov 24 – Dec 5</span>
          </div>
          <div className="flex -space-x-1.5">
            {["bg-amber-500", "bg-pink-500", "bg-emerald-500"].map((c) => (
              <span key={c} className={cn("size-6 rounded-full ring-2 ring-card", c)} />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {cols.map((col, ci) => (
            <div key={col.title} className={cn("rounded-2xl bg-muted p-2.5", ci === 2 && "hidden sm:block")}>
              <p className="flex items-center gap-1.5 px-1 text-xs font-semibold">
                <span className={cn("size-2 rounded-full", col.dot)} />
                {col.title}
                <span className="ml-auto text-muted-foreground">{col.cards.length}</span>
              </p>
              <div className="mt-2.5 space-y-2">
                {col.cards.map((card) => (
                  <div key={card.title} className="rounded-xl border border-border bg-card p-2.5 text-left shadow-sm">
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", card.tagColor)}>
                      {card.tag}
                    </span>
                    <p className={cn("mt-2 text-xs font-semibold", "done" in card && "text-muted-foreground line-through")}>
                      {card.title}
                    </p>
                    {"progress" in card && (
                      <div className="mt-2 h-1.5 rounded-full bg-muted">
                        <div className="h-1.5 rounded-full bg-brand" style={{ width: `${card.progress}%` }} />
                      </div>
                    )}
                    <div className="mt-2 flex items-center justify-between text-muted-foreground">
                      <span className="flex items-center gap-2 text-[10px]">
                        <MessageSquare className="size-3" /> 3
                        <Paperclip className="size-3" /> 1
                      </span>
                      <span className={cn("flex size-5 items-center justify-center rounded-full text-[8px] font-bold text-white", card.color)}>
                        {card.who}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating toast */}
      <div className="absolute -bottom-6 left-4 flex items-center gap-2.5 rounded-2xl border border-border bg-card px-3.5 py-2.5 shadow-xl sm:-left-6">
        <span className="flex size-8 items-center justify-center rounded-full bg-success/15 text-success">
          <CircleCheck className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-semibold">Tomás moved a card to Done</p>
          <p className="text-muted-foreground">Buenos Aires · just now</p>
        </div>
      </div>
      {/* Floating standup bubble */}
      <div className="absolute -top-5 right-4 hidden rounded-2xl border border-border bg-card px-3.5 py-2.5 text-xs shadow-xl sm:block">
        <p className="font-semibold">☕ 6 of 8 standups in</p>
        <p className="text-muted-foreground">Summary ready at 10:00</p>
      </div>
    </div>
  );
}
