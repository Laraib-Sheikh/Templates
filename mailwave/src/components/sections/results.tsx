import { DollarSign, MousePointerClick, MailOpen, ShieldCheck, UserPlus, type LucideIcon } from "lucide-react";
import { results } from "@/config/site";
import { Card, Container, SectionHeader } from "@/components/ui";
import { CountUp, Reveal } from "@/components/effects";

/** Campaign stats bento: open rate, click rate, revenue and list growth with tiny SVG charts. */
export function Results() {
  const { openRate, clickRate, revenue, growth } = results;
  return (
    <section id="results" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="02"
          label="Results"
          title="Every campaign, measured to the cent."
          description="Live reporting shows what each email earns, not just who opened it. Average results across MailWave Growth customers."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* Revenue — the hero tile */}
          <Reveal className="md:col-span-6 lg:col-span-8 lg:row-span-2">
            <Card className="flex h-full flex-col p-6 sm:p-8">
              <TileTitle icon={DollarSign} title="Attributed revenue" sub="Last 8 months, thousands of USD" />
              <p className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">
                $<CountUp value={revenue.value} />K
              </p>
              <p className="mt-2 text-sm text-neon">{revenue.change}</p>
              <RevenueChart />
            </Card>
          </Reveal>

          <Reveal delay={80} className="md:col-span-3 lg:col-span-4">
            <Card className="h-full p-6">
              <TileTitle icon={MailOpen} title="Open rate" sub={openRate.change} />
              <p className="mt-5 text-4xl font-semibold tracking-tight">
                <CountUp value={openRate.value} decimals={1} suffix="%" />
              </p>
              <Sparkline values={openRate.trend} label="Open rate trend over 12 weeks, rising" />
            </Card>
          </Reveal>

          <Reveal delay={140} className="md:col-span-3 lg:col-span-4">
            <Card className="h-full p-6">
              <TileTitle icon={MousePointerClick} title="Click rate" sub={clickRate.change} />
              <p className="mt-5 text-4xl font-semibold tracking-tight">
                <CountUp value={clickRate.value} decimals={1} suffix="%" />
              </p>
              <MiniBars values={clickRate.bars} label="Click rate by week over 12 weeks, rising" />
            </Card>
          </Reveal>

          <Reveal delay={100} className="md:col-span-4 lg:col-span-7">
            <Card className="h-full p-6">
              <TileTitle icon={UserPlus} title="List growth" sub={growth.change} />
              <p className="mt-5 text-4xl font-semibold tracking-tight">
                +<CountUp value={growth.value} />
              </p>
              {/* Stacked source bar */}
              <div className="mt-6 flex h-3 overflow-hidden rounded-full" aria-hidden="true">
                {growth.sources.map((s, i) => (
                  <span
                    key={s.label}
                    style={{
                      width: `${s.value}%`,
                      background: `color-mix(in oklab, var(--neon) ${100 - i * 25}%, var(--wave-2))`,
                    }}
                  />
                ))}
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {growth.sources.map((s, i) => (
                  <li key={s.label} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-dim">
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full"
                        style={{ background: `color-mix(in oklab, var(--neon) ${100 - i * 25}%, var(--wave-2))` }}
                      />
                      {s.label}
                    </span>
                    <span className="font-mono tabular-nums">{s.value}%</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={160} className="md:col-span-2 lg:col-span-5">
            <Card className="flex h-full flex-col justify-between bg-gradient-to-br from-neon/15 to-wave-2/10 p-6">
              <TileTitle icon={ShieldCheck} title="Inbox placement" sub="Primary tab, all providers" />
              <p className="mt-8 text-5xl font-semibold tracking-tight text-neon text-glow">
                <CountUp value={results.deliverability} decimals={1} suffix="%" />
              </p>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function TileTitle({ icon: Icon, title, sub }: { icon: LucideIcon; title: string; sub: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-neon">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-medium">{title}</h3>
        <p className="text-xs text-dim">{sub}</p>
      </div>
    </div>
  );
}

function Sparkline({ values, label }: { values: number[]; label: string }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${36 - ((v - min) / (max - min)) * 30}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="mt-5 h-14 w-full" role="img" aria-label={label}>
      <polyline points={`0,40 ${points} 100,40`} fill="var(--neon)" opacity="0.12" />
      <polyline
        points={points}
        fill="none"
        stroke="var(--neon)"
        strokeWidth="2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function MiniBars({ values, label }: { values: number[]; label: string }) {
  const max = Math.max(...values);
  return (
    <div className="mt-5 flex h-14 items-end gap-1" role="img" aria-label={label}>
      {values.map((v, i) => (
        <span
          key={i}
          className="flex-1 rounded-sm"
          style={{
            height: `${(v / max) * 100}%`,
            background: i === values.length - 1 ? "var(--neon)" : "color-mix(in oklab, var(--wave-2) 55%, transparent)",
          }}
        />
      ))}
    </div>
  );
}

function RevenueChart() {
  const { months } = results.revenue;
  const max = Math.max(...months.map((m) => m.value));
  const x = (i: number) => (i / (months.length - 1)) * 300;
  const y = (v: number) => 110 - (v / max) * 95;
  const line = months.map((m, i) => `${x(i)},${y(m.value)}`).join(" ");
  return (
    <figure className="mt-auto pt-8">
      <svg
        viewBox="0 0 300 120"
        preserveAspectRatio="none"
        className="h-44 w-full sm:h-56"
        role="img"
        aria-label={`Revenue rising from $${months[0].value}K in ${months[0].label} to $${months[months.length - 1].value}K in ${months[months.length - 1].label}`}
      >
        <defs>
          <linearGradient id="rev-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--neon)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--wave-2)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90].map((gy) => (
          <line key={gy} x1="0" x2="300" y1={gy} y2={gy} stroke="var(--line)" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
        ))}
        <polygon points={`0,120 ${line} 300,120`} fill="url(#rev-fill)" />
        <polyline
          points={line}
          fill="none"
          stroke="var(--neon)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <figcaption className="mt-2 flex justify-between font-mono text-[11px] text-faint">
        {months.map((m) => (
          <span key={m.label}>{m.label}</span>
        ))}
      </figcaption>
    </figure>
  );
}
