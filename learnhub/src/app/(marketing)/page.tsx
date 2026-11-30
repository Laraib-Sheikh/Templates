import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  CircleDot,
  GripVertical,
  MessagesSquare,
  PlayCircle,
  Quote,
  ShoppingBag,
  Sparkles,
  Upload,
  Video,
  Wand2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { catalog } from "@/lib/data";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Card, Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";
import { CourseCatalog } from "@/components/marketing/course-catalog";

const proof = [
  { value: "$120M+", label: "earned by creators" },
  { value: "38,000", label: "courses published" },
  { value: "4.2M", label: "students taught" },
  { value: "92%", label: "average completion on cohorts" },
];

const steps = [
  {
    icon: Upload,
    title: "Upload your lessons",
    body: "Drop in videos, PDFs and slides. We transcode, caption and organise them into modules.",
  },
  {
    icon: Wand2,
    title: "Design your course page",
    body: "Pick a layout, add your story and reviews. Checkout, coupons and payment plans are built in.",
  },
  {
    icon: ShoppingBag,
    title: "Sell and teach",
    body: "Share your link, get paid weekly and watch students progress from your dashboard.",
  },
];

const testimonials = [
  {
    quote:
      "I moved 900 students over in an afternoon. Completion rates went up because the player and the community live in the same place.",
    name: "Aiko Tanaka",
    role: "Photography instructor",
    metric: "$84k",
    metricLabel: "first-year revenue",
  },
  {
    quote:
      "Payment plans doubled the sales of my flagship course. I didn’t touch a line of code to set them up.",
    name: "Marcus Hale",
    role: "Brand strategist",
    metric: "2.1×",
    metricLabel: "more sales with payment plans",
  },
  {
    quote:
      "Quizzes and certificates made our team training feel like a real programme. Our managers check progress weekly.",
    name: "Priya Desai",
    role: "L&D lead, Northwind",
    metric: "1,400",
    metricLabel: "employees trained",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: dark band with a course player mock */}
      <section className="relative overflow-hidden bg-hero text-hero-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(129,140,248,0.45), transparent 40%), radial-gradient(circle at 85% 70%, rgba(251,191,36,0.25), transparent 35%)",
          }}
        />
        <Container className="relative grid items-center gap-14 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium">
              <Sparkles className="size-3.5 text-accent" aria-hidden="true" /> New: cohort courses with live
              sessions
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-pretty text-hero-foreground/75">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton
                href="/signup"
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent-hover"
              >
                Start your course free <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/#catalog"
                size="lg"
                variant="ghost"
                className="border border-white/20 text-hero-foreground hover:bg-white/10"
              >
                <PlayCircle className="size-4" aria-hidden="true" /> Browse example courses
              </LinkButton>
            </div>
            <p className="mt-4 text-sm text-hero-foreground/60">
              Free plan forever · 0% fees on paid plans · Cancel anytime
            </p>
          </div>

          <CoursePlayerMock />
        </Container>
      </section>

      {/* Proof numbers */}
      <section className="border-b border-border py-12">
        <Container>
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {proof.map((p) => (
              <div key={p.label} className="flex flex-col-reverse text-center">
                <dt className="mt-1 text-sm text-muted-foreground">{p.label}</dt>
                <dd className="font-display text-3xl font-semibold text-brand sm:text-4xl">{p.value}</dd>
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
            title="One platform from first lesson to final certificate"
            description="Stop stitching together a video host, a checkout, a forum and an email tool."
          />
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <BentoTile
              className="sm:col-span-2"
              icon={GripVertical}
              title="Drag-and-drop course builder"
              body="Arrange modules and lessons, schedule drip content and preview as a student."
            >
              <CurriculumMock />
            </BentoTile>
            <BentoTile
              icon={ShoppingBag}
              title="Checkout that converts"
              body="One-page checkout with coupons, bundles, upsells and payment plans."
            >
              <div className="mt-5 space-y-2 rounded-xl border border-border bg-background p-3 text-sm">
                <div className="flex justify-between">
                  <span>UI Design Foundations</span>
                  <span className="tabular-nums">$149</span>
                </div>
                <div className="flex justify-between text-success">
                  <span>Coupon BLACKFRIDAY</span>
                  <span className="tabular-nums">−$45</span>
                </div>
                <div className="flex h-9 items-center justify-center rounded-lg bg-accent text-sm font-semibold text-accent-foreground">
                  Pay $104
                </div>
              </div>
            </BentoTile>
            <BentoTile
              icon={CircleDot}
              title="Quizzes and assignments"
              body="Check understanding with graded quizzes and file-upload assignments."
            >
              <div className="mt-5 space-y-2 text-sm">
                {["Contrast ratio", "Visual hierarchy", "Kerning"].map((o, i) => (
                  <div
                    key={o}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-3 py-2",
                      i === 1 ? "border-brand bg-brand-soft text-brand" : "border-border",
                    )}
                  >
                    <span
                      className={cn(
                        "size-3.5 rounded-full border-2",
                        i === 1 ? "border-brand bg-brand" : "border-muted-foreground/40",
                      )}
                    />
                    {o}
                  </div>
                ))}
              </div>
            </BentoTile>
            <BentoTile
              className="sm:col-span-2"
              icon={BarChart3}
              title="Know where students get stuck"
              body="Lesson-level drop-off, quiz scores and revenue per course in one dashboard."
            >
              <div className="mt-5 flex h-28 items-end gap-1.5" aria-hidden="true">
                {[100, 94, 90, 86, 81, 64, 60, 57, 55, 52, 50, 49].map((h, i) => (
                  <div
                    key={i}
                    className={cn("flex-1 rounded-t", i === 5 ? "bg-accent" : "bg-brand/70")}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Lesson 6 loses 17% of students. Consider splitting it.
              </p>
            </BentoTile>
            <BentoTile
              icon={MessagesSquare}
              title="Built-in community"
              body="Threads under every lesson and a space for your students to meet."
            />
            <BentoTile
              icon={Award}
              title="Certificates"
              body="Branded certificates issued automatically when a course is completed."
            />
            <BentoTile
              icon={Video}
              title="Unlimited video hosting"
              body="Adaptive streaming, captions and playback speed, with no extra bill."
            />
          </div>
        </Container>
      </section>

      {/* Course catalog preview */}
      <section id="catalog" className="scroll-mt-20 bg-muted/60 py-24">
        <Container>
          <SectionHeading
            eyebrow="Made with LearnHub"
            title="Courses our creators are selling right now"
            description="Every course page, player and checkout below runs on the same template you get."
            className="mb-10"
          />
          <CourseCatalog courses={catalog} />
        </Container>
      </section>

      {/* How it works: horizontal timeline */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="How it works" title="From idea to first sale in a weekend" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-3">
            <span
              aria-hidden="true"
              className="absolute top-6 right-[16%] left-[16%] hidden h-px bg-linear-to-r from-brand via-accent to-brand md:block"
            />
            {steps.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto flex size-12 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-lg shadow-brand/30">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Testimonials with outcome metrics */}
      <section className="bg-muted/60 py-24">
        <Container>
          <SectionHeading eyebrow="Creator stories" title="Real courses, real income" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="flex flex-col rounded-2xl p-6">
                <p className="font-display text-4xl font-semibold text-brand">{t.metric}</p>
                <p className="text-sm text-muted-foreground">{t.metricLabel}</p>
                <figure className="mt-6 flex flex-1 flex-col border-t border-border pt-6">
                  <Quote className="size-6 text-accent" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1 text-pretty">{t.quote}</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-muted-foreground">{t.role}</span>
                  </figcaption>
                </figure>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Keep more of every sale"
            description="Start free. Paid plans have zero transaction fees."
            className="mb-10"
          />
          <PricingTable />
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-muted/60 py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions from creators" className="mb-12" />
          <Faq />
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-hero px-6 py-16 text-center text-hero-foreground sm:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
            />
            <h2 className="relative font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Your expertise is worth more than a free YouTube video
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-hero-foreground/75">
              Join 18,000 creators teaching on {siteConfig.name}.
            </p>
            <LinkButton
              href="/signup"
              size="lg"
              className="relative mt-8 bg-accent text-accent-foreground hover:bg-accent-hover"
            >
              Create your first course <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}

function BentoTile({
  icon: Icon,
  title,
  body,
  className,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Card className={cn("flex flex-col rounded-2xl p-6", className)}>
      <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      {children && <div aria-hidden="true">{children}</div>}
    </Card>
  );
}

function CurriculumMock() {
  const modules = [
    { title: "Module 1 · Seeing like a designer", lessons: 6, done: true },
    { title: "Module 2 · Layout and grids", lessons: 8, done: true },
    { title: "Module 3 · Color and contrast", lessons: 7, done: false },
  ];
  return (
    <ul className="mt-5 space-y-2">
      {modules.map((m, i) => (
        <li
          key={m.title}
          className={cn(
            "flex items-center gap-3 rounded-xl border bg-background px-3 py-2.5 text-sm",
            i === 2 ? "border-dashed border-brand shadow-md" : "border-border",
          )}
        >
          <GripVertical className="size-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate font-medium">{m.title}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{m.lessons} lessons</span>
          {m.done ? (
            <span className="shrink-0 rounded-full bg-success/15 px-2 py-0.5 text-xs text-success">Live</span>
          ) : (
            <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-xs text-foreground">
              Drip: day 14
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Hero mock: a student's course player with a lesson list and a floating sale toast. */
function CoursePlayerMock() {
  const lessons = [
    { title: "Why hierarchy matters", time: "6:12", done: true },
    { title: "Size, weight and color", time: "9:40", done: true },
    { title: "Spacing as a signal", time: "11:05", current: true },
    { title: "Project: redesign a pricing page", time: "18:30" },
  ];
  return (
    <div className="relative" aria-hidden="true">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-card text-foreground shadow-2xl shadow-black/40">
        <div
          className="relative flex aspect-video items-center justify-center"
          style={{ background: "linear-gradient(135deg, #6366f1 0%, #a855f7 55%, #f472b6 100%)" }}
        >
          <span className="absolute top-3 left-3 rounded-md bg-black/30 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Module 2 · Lesson 3
          </span>
          <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-brand shadow-xl">
            <PlayCircle className="size-9" />
          </span>
          <div className="absolute inset-x-3 bottom-3">
            <div className="h-1.5 rounded-full bg-white/30">
              <div className="h-1.5 w-2/5 rounded-full bg-accent" />
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] text-white/90">
              <span>4:26</span>
              <span>11:05</span>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between text-sm">
            <p className="font-semibold">UI Design Foundations</p>
            <p className="text-xs text-muted-foreground">58% complete</p>
          </div>
          <ul className="mt-3 space-y-1">
            {lessons.map((l) => (
              <li
                key={l.title}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm",
                  l.current && "bg-brand-soft text-brand",
                )}
              >
                {l.done ? (
                  <CheckCircle2 className="size-4 shrink-0 text-success" />
                ) : (
                  <PlayCircle className="size-4 shrink-0 opacity-60" />
                )}
                <span className="min-w-0 flex-1 truncate">{l.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{l.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute -top-5 right-2 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-foreground shadow-xl sm:-right-6">
        <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-accent-foreground dark:text-accent">
          <ShoppingBag className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-semibold">New sale · $149</p>
          <p className="text-muted-foreground">Emma enrolled just now</p>
        </div>
      </div>

      <div className="absolute -bottom-5 left-2 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-xl sm:-left-6 sm:flex">
        <Award className="size-4 text-accent" /> Certificate issued to Olivia
      </div>
    </div>
  );
}
