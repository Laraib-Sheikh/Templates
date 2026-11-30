import { hero, logos } from "@/config/site";
import { Container, Highlight, NeonButton } from "@/components/ui";
import { CountUp, NeonField, Reveal } from "@/components/effects";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      <div className="absolute inset-0 -z-10">
        <NeonField />
        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-neon/10 blur-[120px]"
        />
      </div>

      <Container>
        <Reveal immediate>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs tracking-widest text-dim uppercase backdrop-blur">
            <span className="size-1.5 rounded-full bg-neon animate-pulse-dot" aria-hidden="true" />
            {hero.kicker}
          </p>
        </Reveal>

        <Reveal immediate delay={100}>
          <h1 className="mt-8 max-w-5xl text-5xl leading-[0.95] font-semibold tracking-tighter text-balance sm:text-7xl lg:text-[6.5rem]">
            <Highlight text={hero.title} />
          </h1>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal immediate delay={200} className="lg:col-span-6">
            <p className="max-w-xl text-lg text-dim text-pretty sm:text-xl">{hero.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <NeonButton href={hero.primary.href}>{hero.primary.label}</NeonButton>
              <NeonButton href={hero.secondary.href} variant="outline">
                {hero.secondary.label}
              </NeonButton>
            </div>
          </Reveal>

          <Reveal immediate delay={300} className="lg:col-span-6">
            <dl className="grid grid-cols-3 divide-x divide-line rounded-3xl border border-line bg-surface/60 backdrop-blur">
              {hero.stats.map((s) => (
                <div key={s.label} className="p-4 sm:p-6">
                  <dt className="text-xs text-dim sm:text-sm">{s.label}</dt>
                  <dd className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
                    <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>

      {/* Logo strip */}
      <div className="mt-24 border-y border-line bg-bg/60 py-8 backdrop-blur">
        <Container>
          <p className="text-center font-mono text-xs tracking-widest text-faint uppercase">
            Powering 4,000+ teams worldwide
          </p>
        </Container>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <ul className="flex w-max animate-marquee gap-16 pr-16">
            {[...logos, ...logos].map((name, i) => (
              <li
                key={i}
                aria-hidden={i >= logos.length ? true : undefined}
                className="text-2xl font-semibold tracking-tight whitespace-nowrap text-faint"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
