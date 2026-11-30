import { Activity, Globe2 } from "lucide-react";
import { analytics, marquee } from "@/config/site";
import { Card, Container, SectionHeader } from "@/components/ui";
import { CountUp, Reveal } from "@/components/effects";

const healthColors = ["var(--neon)", "#ffb13d", "#ff5a5a"];

export function Analytics() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeader
          index="04"
          label="Analytics"
          title="See everything. Fix things before they break."
          description="Live dashboards for health, speed and cost, with AI that explains what changed."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Card className="h-full p-6">
              <CardTitle icon={Activity} title="System health" sub="All services, last 24h" />
              <HealthDonut />
            </Card>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <Card className="h-full p-6">
              <CardTitle title="Performance score" sub="Monthly average, higher is better" />
              <PerformanceBars />
            </Card>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <Card className="h-full p-6">
              <CardTitle icon={Globe2} title="Latency by region" sub="p50 response time, before → after Autopilot" />
              <ul className="mt-6 space-y-5">
                {analytics.regions.map((r) => (
                  <li key={r.city}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span>
                        <span className="font-medium">{r.city}</span>{" "}
                        <span className="font-mono text-xs text-faint">{r.zone}</span>
                      </span>
                      <span className="font-mono text-xs tabular-nums text-dim">
                        <span className="line-through decoration-faint">{r.before}ms</span>{" "}
                        → <span className="text-neon">{r.after}ms</span>
                      </span>
                    </div>
                    <div className="relative mt-2 h-2 rounded-full bg-surface-2">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-faint/60"
                        style={{ width: `${r.before}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-neon"
                        style={{ width: `${r.after}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-5">
            <Card className="flex h-full flex-col items-center justify-center p-6 text-center">
              <ScoreRing score={analytics.score} />
              <p className="mt-4 font-semibold">Platform score</p>
              <p className="text-sm text-dim">Speed, security, cost and reliability combined</p>
            </Card>
          </Reveal>
        </div>
      </Container>

      {/* Stats marquee */}
      <div className="mt-24 overflow-hidden border-y border-line bg-neon py-5 text-neon-ink">
        <ul className="flex w-max animate-marquee gap-10 pr-10">
          {[...marquee, ...marquee].map((m, i) => (
            <li
              key={i}
              aria-hidden={i >= marquee.length ? true : undefined}
              className="flex items-center gap-10 text-2xl font-semibold tracking-tight whitespace-nowrap"
            >
              {m}
              <span aria-hidden="true">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CardTitle({
  icon: Icon,
  title,
  sub,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  sub: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-dim">{sub}</p>
      </div>
      {Icon && <Icon className="size-5 text-faint" aria-hidden="true" />}
    </div>
  );
}

function HealthDonut() {
  const total = analytics.health.reduce((a, b) => a + b.value, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  const gap = 4;
  const offsets = analytics.health.map((_, i) =>
    analytics.health.slice(0, i).reduce((sum, h) => sum + (h.value / total) * c, 0),
  );
  return (
    <div className="mt-6 flex items-center gap-6">
      <svg viewBox="0 0 140 140" className="size-36 shrink-0 -rotate-90" role="img" aria-label="Health breakdown">
        {analytics.health.map((h, i) => {
          const len = (h.value / total) * c;
          return (
            <circle
              key={h.label}
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke={healthColors[i]}
              strokeWidth="14"
              strokeDasharray={`${Math.max(0, len - gap)} ${c}`}
              strokeDashoffset={-offsets[i]}
            >
              <title>{`${h.label}: ${h.value}%`}</title>
            </circle>
          );
        })}
      </svg>
      <ul className="space-y-3 text-sm">
        {analytics.health.map((h, i) => (
          <li key={h.label} className="flex items-center gap-2.5">
            <span className="size-2.5 rounded-full" style={{ background: healthColors[i] }} aria-hidden="true" />
            <span className="text-dim">{h.label}</span>
            <span className="ml-auto pl-4 font-semibold tabular-nums">{h.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PerformanceBars() {
  const data = analytics.performance;
  return (
    <div className="mt-6">
      <div className="flex h-52 items-end gap-2 sm:gap-3" role="img" aria-label="Performance score by month">
        {data.map((d, i) => {
          const last = i === data.length - 1;
          return (
            <div key={d.label} className="group relative flex h-full flex-1 flex-col justify-end">
              <span className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-xs whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100">
                {d.label}: {d.value}
              </span>
              <div
                className={last ? "rounded-t-md bg-neon" : "rounded-t-md bg-neon/25 transition-colors group-hover:bg-neon/60"}
                style={{ height: `${d.value}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-3">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center font-mono text-xs text-faint">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative size-48">
      <svg viewBox="0 0 180 180" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="90" cy="90" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="10" />
        <circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          stroke="var(--neon)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * c} ${c}`}
          style={{ filter: "drop-shadow(0 0 8px var(--neon))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-semibold tracking-tight">
          <CountUp value={score} />
        </span>
        <span className="font-mono text-xs text-dim">/ 100</span>
      </div>
    </div>
  );
}
