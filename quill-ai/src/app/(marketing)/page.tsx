import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Globe2,
  Megaphone,
  Mail,
  PenLine,
  ScanSearch,
  Sparkles,
  Wand2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card, Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

const stats = [
  { value: "12M+", label: "words drafted every week" },
  { value: "4.2 hrs", label: "saved per writer, per week" },
  { value: "38%", label: "lift in email click-through" },
  { value: "25", label: "languages, one brand voice" },
];

const useCases = [
  {
    icon: PenLine,
    eyebrow: "Blog & SEO",
    title: "From keyword to publish-ready article",
    body: "Give Quill a target keyword and it builds a brief from the pages that already rank, drafts an outline you can reorder, then writes each section with headings, links and a meta description.",
    points: ["SEO score as you type", "Internal link suggestions", "Readability grade for your audience"],
  },
  {
    icon: Mail,
    eyebrow: "Email & lifecycle",
    title: "Campaigns that people actually open",
    body: "Generate subject lines, preview text and full sequences for launches, onboarding and win-back flows. Quill predicts which variant will win before you send.",
    points: ["Subject line scoring", "A/B variants in one click", "Spam-word warnings"],
  },
  {
    icon: Megaphone,
    eyebrow: "Ads & social",
    title: "Every channel, every character limit",
    body: "Turn one message into Google, Meta and LinkedIn ads, plus a week of social posts, each sized for the platform and checked against your style guide.",
    points: ["Platform-aware lengths", "Hook and CTA variations", "Repurpose any long-form piece"],
  },
];

const testimonials = [
  {
    quote:
      "Our team of three now ships the content calendar of a team of ten. Quill’s brand voice is so close to ours that our editor stopped rewriting intros.",
    name: "Hannah Okafor",
    role: "Head of Content, Fernway",
  },
  {
    quote:
      "The SEO briefs alone paid for the plan in the first month. Two of our Quill-drafted guides now rank on page one.",
    name: "Diego Alvarez",
    role: "SEO Lead, Tidewater",
  },
  {
    quote:
      "We tested five AI writers. Quill was the only one our legal team approved, thanks to source flags and the approval workflow.",
    name: "Mei Tanaka",
    role: "Marketing Director, Orbitly",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: split layout with an editor mock */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,var(--brand-soft),transparent_55%)]"
        />
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Badge>
              <Sparkles className="size-3.5" aria-hidden="true" /> Brand Voice 2.0 is here
            </Badge>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Write campaigns that sound like <em className="text-brand">you</em>, ten times
              faster
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/signup" size="lg">
                Start writing free <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/dashboard/documents" size="lg" variant="secondary">
                Open the editor
              </LinkButton>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["10,000 free words a month", "No credit card", "Cancel any time"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="size-4 text-brand" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <EditorPreview />
        </Container>
      </section>

      {/* Stats */}
      <section aria-label="Quill in numbers" className="border-b border-border">
        <Container>
          <dl className="grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse px-4 py-10 text-center">
                <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
                <dd className="font-serif text-4xl text-brand sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Features: bento grid */}
      <section id="features" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title="An editor that writes with you, not for you"
            description="Quill drafts, rewrites and fact-checks inside one calm writing space, so you stay in control of every word."
          />
          <div className="mt-16 grid gap-4 md:grid-cols-6">
            <Card className="flex flex-col p-6 md:col-span-4">
              <FeatureIcon icon={Wand2} />
              <h3 className="mt-4 font-serif text-2xl">Brand voice that learns from your best work</h3>
              <p className="mt-2 max-w-lg text-sm text-muted-foreground">
                Paste three pieces you love. Quill extracts tone, rhythm and vocabulary, then scores
                every sentence against it.
              </p>
              <div className="mt-6 grid gap-2 sm:grid-cols-3" aria-hidden="true">
                {[
                  { k: "Warm", v: 82 },
                  { k: "Confident", v: 74 },
                  { k: "Playful", v: 41 },
                ].map((t) => (
                  <div key={t.k} className="rounded-lg border border-border bg-background p-3">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">{t.k}</span>
                      <span className="text-muted-foreground">{t.v}%</span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-muted">
                      <div className="h-1.5 rounded-full bg-brand" style={{ width: `${t.v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="bg-brand p-6 text-brand-foreground md:col-span-2">
              <ScanSearch className="size-6" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl">SEO briefs in 30 seconds</h3>
              <p className="mt-2 text-sm opacity-90">
                Headings, questions and keywords pulled from the top results for any search term.
              </p>
              <p className="mt-6 font-serif text-6xl" aria-hidden="true">
                94<span className="text-2xl">/100</span>
              </p>
            </Card>
            <Card className="p-6 md:col-span-2">
              <FeatureIcon icon={BookOpenCheck} />
              <h3 className="mt-4 font-serif text-2xl">Source flags</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Claims that need evidence are highlighted, so nothing unverified reaches publish.
              </p>
            </Card>
            <Card className="p-6 md:col-span-2">
              <FeatureIcon icon={Globe2} />
              <h3 className="mt-4 font-serif text-2xl">25 languages</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Translate a finished piece and keep the same voice in every market.
              </p>
            </Card>
            <Card className="p-6 md:col-span-2">
              <FeatureIcon icon={Sparkles} />
              <h3 className="mt-4 font-serif text-2xl">One-click rewrites</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Shorten, expand, simplify or punch up any paragraph without leaving the page.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Use cases: alternating rows */}
      <section id="use-cases" className="scroll-mt-20 bg-muted/50 py-24">
        <Container>
          <SectionHeading eyebrow="Use cases" title="Built for every format marketers ship" />
          <div className="mt-16 space-y-16">
            {useCases.map((u, i) => (
              <div key={u.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                  <p className="flex items-center gap-2 text-sm font-semibold text-brand">
                    <u.icon className="size-4" aria-hidden="true" /> {u.eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">{u.title}</h3>
                  <p className="mt-4 text-muted-foreground text-pretty">{u.body}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {u.points.map((p) => (
                      <li key={p} className="flex items-center gap-2">
                        <Check className="size-4 text-brand" aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <UseCaseMock index={i} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials: one featured quote and two supporting */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Customer stories" title="Content teams write with Quill" />
          <div className="mt-16 grid gap-6 lg:grid-cols-5">
            <figure className="rounded-2xl border border-border bg-card p-8 lg:col-span-3">
              <blockquote className="font-serif text-2xl leading-snug text-pretty sm:text-3xl">
                “{testimonials[0].quote}”
              </blockquote>
              <Person name={testimonials[0].name} role={testimonials[0].role} />
            </figure>
            <div className="grid gap-6 lg:col-span-2">
              {testimonials.slice(1).map((t) => (
                <figure key={t.name} className="rounded-2xl border border-border bg-card p-6">
                  <blockquote className="text-pretty">“{t.quote}”</blockquote>
                  <Person name={t.name} role={t.role} />
                </figure>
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
            title="Pay for words, not seats you don’t use"
            description="Start free. Upgrade when Quill becomes part of your weekly workflow."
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
          <div className="grid items-center gap-8 rounded-3xl border border-border bg-brand-soft px-6 py-14 sm:px-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="font-serif text-4xl tracking-tight text-balance sm:text-5xl">
                Your next campaign is a blank page away.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Join 9,000 marketers who draft, edit and publish with {siteConfig.name}.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <LinkButton href="/signup" size="lg">
                Start writing free <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/contact" size="lg" variant="secondary">
                Book a demo
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function FeatureIcon({ icon: Icon }: { icon: typeof Sparkles }) {
  return (
    <div className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
      <Icon className="size-5" aria-hidden="true" />
    </div>
  );
}

function Person({ name, role }: { name: string; role: string }) {
  return (
    <figcaption className="mt-6 flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
        {name
          .split(" ")
          .map((n) => n[0])
          .join("")}
      </span>
      <span>
        <span className="block text-sm font-semibold">{name}</span>
        <span className="block text-sm text-muted-foreground">{role}</span>
      </span>
    </figcaption>
  );
}

/** HTML mock of the Quill editor with an inline AI suggestion, so the hero needs no images. */
function EditorPreview() {
  return (
    <div className="relative min-w-0" aria-hidden="true">
      <div className="rounded-2xl border border-border bg-card shadow-2xl shadow-brand/10">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-brand" />
            <span className="truncate text-xs text-muted-foreground">
              Spring launch · Blog post
            </span>
          </div>
          <span className="shrink-0 rounded-md bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand">
            Voice match 92%
          </span>
        </div>
        <div className="space-y-4 p-5 sm:p-8">
          <p className="font-serif text-2xl leading-tight sm:text-3xl">
            5 ways to plan a calmer content calendar
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Most content calendars fail in week three. Not because teams run out of ideas, but
            because{" "}
            <span className="rounded bg-brand-soft px-0.5 text-foreground underline decoration-brand decoration-2 underline-offset-2">
              there is a lot of stuff to do and not enough time
            </span>
            .
          </p>
          <div className="rounded-xl border border-brand/40 bg-background p-4 shadow-lg">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-brand">
              <Sparkles className="size-3.5" /> Quill suggests · Make it sharper
            </p>
            <p className="mt-2 text-sm">
              because every request lands on the same three people at once.
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-md bg-brand px-2.5 py-1 text-xs font-medium text-brand-foreground">
                Accept
              </span>
              <span className="rounded-md border border-border px-2.5 py-1 text-xs">Try again</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-full rounded-full bg-muted" />
            <div className="h-2.5 w-11/12 rounded-full bg-muted" />
            <div className="h-2.5 w-3/4 rounded-full bg-muted" />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 left-4 hidden rounded-xl border border-border bg-card px-4 py-3 shadow-xl sm:block">
        <p className="text-xs text-muted-foreground">SEO score</p>
        <p className="font-serif text-2xl text-brand">87 / 100</p>
      </div>
    </div>
  );
}

function UseCaseMock({ index }: { index: number }) {
  if (index === 1) {
    return (
      <Card className="space-y-3 p-6" aria-hidden="true">
        <p className="text-xs font-semibold text-muted-foreground uppercase">Subject line ideas</p>
        {[
          { t: "Your Monday plan, already written", s: 91 },
          { t: "We saved you 4 hours this week", s: 84 },
          { t: "New: templates for launch week", s: 67 },
        ].map((l) => (
          <div
            key={l.t}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm"
          >
            <span className="min-w-0 truncate">{l.t}</span>
            <span className="shrink-0 rounded-md bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
              {l.s}
            </span>
          </div>
        ))}
      </Card>
    );
  }
  if (index === 2) {
    return (
      <div className="grid gap-3 sm:grid-cols-2" aria-hidden="true">
        {[
          { ch: "LinkedIn", t: "Content calendars break in week three. Here is the fix our team uses." },
          { ch: "Google Ads", t: "Plan a Month of Content in an Hour | Try Quill Free" },
          { ch: "Instagram", t: "Week 3 of your content plan feeling heavy? Save this." },
          { ch: "X", t: "Hot take: your content calendar needs fewer ideas, not more." },
        ].map((p) => (
          <Card key={p.ch} className="p-4">
            <p className="text-xs font-semibold text-brand">{p.ch}</p>
            <p className="mt-2 text-sm">{p.t}</p>
          </Card>
        ))}
      </div>
    );
  }
  return (
    <Card className="p-6" aria-hidden="true">
      <p className="text-xs font-semibold text-muted-foreground uppercase">Outline</p>
      <ol className="mt-3 space-y-2 text-sm">
        {["Why calendars fail in week three", "Batch by theme, not by channel", "Write once, repurpose five times", "Leave 20% of slots empty"].map(
          (h, i) => (
            <li key={h} className="flex gap-3 rounded-lg border border-border bg-background px-4 py-2.5">
              <span className="font-serif text-brand">H2.{i + 1}</span>
              <span className="min-w-0">{h}</span>
            </li>
          ),
        )}
      </ol>
      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>Keyword: content calendar</span>
        <span className="font-semibold text-brand">SEO 94</span>
      </div>
    </Card>
  );
}
