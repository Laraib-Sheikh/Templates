import { ShieldCheck } from "lucide-react";
import { compliance, hero } from "@/config/site";
import { Container, Highlight, NeonButton } from "@/components/ui";
import { CountUp, RadarField, Reveal } from "@/components/effects";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-36">
      {/* Grid backdrop fading out at the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]"
      />

      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal immediate>
            <p className="inline-flex items-center gap-2.5 rounded-md border border-line bg-surface/80 px-3 py-1.5 font-mono text-xs text-dim uppercase backdrop-blur">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-neon animate-pulse-dot" />
              </span>
              {hero.kicker}
            </p>
          </Reveal>

          <Reveal immediate delay={100}>
            <h1 className="mt-8 text-5xl leading-[0.98] font-semibold tracking-tighter text-balance sm:text-6xl xl:text-7xl">
              <Highlight text={hero.title} />
            </h1>
          </Reveal>

          <Reveal immediate delay={200}>
            <p className="mt-6 max-w-xl text-lg text-dim text-pretty">{hero.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <NeonButton href={hero.primary.href}>{hero.primary.label}</NeonButton>
              <NeonButton href={hero.secondary.href} variant="outline">
                {hero.secondary.label}
              </NeonButton>
            </div>
          </Reveal>

          <Reveal immediate delay={300}>
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {hero.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-dim sm:text-sm">{s.label}</dt>
                  <dd className="font-mono text-2xl font-semibold tracking-tight text-neon sm:text-3xl">
                    <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Radar scope */}
        <Reveal immediate delay={150} className="lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-[12%] -z-10 rounded-full bg-neon/10 blur-3xl" />
            <RadarField />
            {/* HUD labels */}
            <span aria-hidden="true" className="absolute top-2 left-2 font-mono text-[10px] text-faint uppercase sm:text-xs">
              scope · global
            </span>
            <span aria-hidden="true" className="absolute right-2 bottom-2 font-mono text-[10px] text-faint uppercase sm:text-xs">
              sweep 6.0s
            </span>
            <div className="absolute right-0 bottom-[14%] rounded-lg border border-alert/40 bg-bg/85 px-3 py-2 font-mono text-[11px] backdrop-blur sm:right-4">
              <p className="flex items-center gap-1.5 text-alert">
                <span className="size-1.5 rounded-full bg-alert animate-pulse-dot" aria-hidden="true" />
                CRITICAL · contained
              </p>
              <p className="text-dim">C2 beacon · OPS-SRV-07</p>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Compliance strip */}
      <div className="mt-20 border-y border-line bg-surface/50 py-8 backdrop-blur">
        <Container className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
          <p className="font-mono text-xs tracking-widest text-faint uppercase">Independently audited</p>
          <ul className="flex flex-wrap justify-center gap-3" aria-label="Compliance certifications">
            {compliance.map((c) => (
              <li
                key={c.name}
                className="group flex items-center gap-2.5 rounded-lg border border-line bg-bg px-3 py-2 transition-colors hover:border-neon/50"
              >
                <ShieldCheck className="size-5 text-neon" aria-hidden="true" />
                <span className="leading-tight">
                  <span className="block font-mono text-sm font-semibold">{c.name}</span>
                  <span className="block text-[11px] text-dim">{c.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
