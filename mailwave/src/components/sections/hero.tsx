import { Send, Sparkles } from "lucide-react";
import { hero, logos } from "@/config/site";
import { Container, Highlight, NeonButton } from "@/components/ui";
import { CountUp, Reveal, WaveField } from "@/components/effects";

export function Hero() {
  const { preview } = hero;
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      <div className="absolute inset-0 -z-10">
        <WaveField />
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 h-[28rem] w-[min(60rem,100%)] -translate-x-1/2 rounded-full bg-wave-2/15 blur-[120px]"
        />
      </div>

      <Container className="text-center">
        <Reveal immediate>
          <p className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-3 py-1.5 text-xs font-medium text-neon backdrop-blur">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {hero.kicker}
          </p>
        </Reveal>

        <Reveal immediate delay={100}>
          <h1 className="mx-auto mt-8 max-w-5xl text-5xl leading-[0.98] font-semibold tracking-tighter text-balance sm:text-7xl lg:text-8xl">
            <Highlight text={hero.title} />
          </h1>
        </Reveal>

        <Reveal immediate delay={200}>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-dim text-pretty sm:text-xl">{hero.subtitle}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <NeonButton href={hero.primary.href}>{hero.primary.label}</NeonButton>
            <NeonButton href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </NeonButton>
          </div>
        </Reveal>

        {/* Mock campaign window */}
        <Reveal immediate delay={300} className="mx-auto mt-16 max-w-3xl text-left sm:mt-20">
          <figure
            aria-label="Example campaign being sent"
            className="overflow-hidden rounded-3xl border border-line bg-surface/80 shadow-2xl shadow-neon/10 backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 border-b border-line px-5 py-3">
              <span className="size-2.5 rounded-full bg-faint" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-faint" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-faint" aria-hidden="true" />
              <span className="ml-3 truncate font-mono text-xs text-dim">campaign / {preview.from.toLowerCase()}</span>
            </div>

            <div className="grid gap-6 p-5 sm:grid-cols-5 sm:p-6">
              <div className="sm:col-span-3">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-neon to-wave-2 text-sm font-bold text-neon-ink"
                  >
                    {preview.from.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{preview.from}</p>
                    <p className="truncate text-sm">{preview.subject}</p>
                    <p className="mt-1 text-sm text-dim">{preview.snippet}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs text-dim">
                    <span className="inline-flex items-center gap-1.5">
                      <Send className="size-3.5 text-neon" aria-hidden="true" />
                      Sending to {preview.audience.toLocaleString("en-US")} subscribers
                    </span>
                    <span className="font-mono tabular-nums">{preview.sent}%</span>
                  </div>
                  <div
                    className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2"
                    role="progressbar"
                    aria-label="Campaign send progress"
                    aria-valuenow={preview.sent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-wave-2 to-neon"
                      style={{ width: `${preview.sent}%` }}
                    />
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-3 gap-2 sm:col-span-2 sm:grid-cols-1">
                {preview.stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col justify-between rounded-2xl border border-line bg-bg/60 px-3 py-2.5 sm:flex-row sm:items-center"
                  >
                    <dt className="text-xs text-dim">{s.label}</dt>
                    <dd className="text-lg font-semibold tracking-tight text-neon sm:text-xl">
                      <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </figure>
        </Reveal>
      </Container>

      {/* Customer strip */}
      <div className="mt-20 py-10">
        <Container>
          <p className="text-center text-sm text-dim">Trusted by 9,000+ brands sending 2B emails a month</p>
        </Container>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <ul className="flex w-max animate-marquee gap-14 pr-14">
            {[...logos, ...logos].map((name, i) => (
              <li
                key={i}
                aria-hidden={i >= logos.length ? true : undefined}
                className="text-xl font-semibold tracking-tight whitespace-nowrap text-faint italic"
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
