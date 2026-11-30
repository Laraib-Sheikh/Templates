import { Brain, Radar, ShieldCheck, type LucideIcon } from "lucide-react";
import { detection, manifesto } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal, ScrollText } from "@/components/effects";

export function Manifesto() {
  return (
    <section className="py-28 sm:py-40">
      <Container>
        <p className="mb-8 font-mono text-xs tracking-widest text-neon uppercase">{"// why cipher"}</p>
        <ScrollText
          text={manifesto}
          className="max-w-6xl text-3xl leading-tight font-semibold tracking-tight sm:text-5xl"
        />
      </Container>
    </section>
  );
}

const icons: LucideIcon[] = [Radar, Brain, ShieldCheck];

/** Each step's mini "screen": rows of fake log bars. `hit` marks the suspicious row. */
const screens = [
  { rows: [70, 45, 88, 52, 64, 38], hit: -1 },
  { rows: [60, 82, 40, 74, 55, 66], hit: 3 },
  { rows: [50, 72, 64, 30, 80, 44], hit: 3 },
];

export function Detection() {
  return (
    <section id="detection" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="02"
          label="Detection"
          title="How Cipher catches what others miss."
          description="Three stages run continuously on every event, from raw signal to contained threat."
        />

        <ol className="relative mt-16 grid gap-4 lg:grid-cols-3 lg:gap-10">
          {detection.map((s, i) => {
            const Icon = icons[i];
            const screen = screens[i];
            return (
              <Reveal as="li" key={s.step} delay={i * 120} className="relative">
                {/* Connector to the next step (desktop) with a travelling beam */}
                {i < detection.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-24 -right-10 hidden h-px w-10 overflow-hidden bg-line lg:block"
                  >
                    <span className="absolute inset-y-0 left-0 w-1/4 animate-beam bg-neon shadow-[0_0_8px_var(--neon)]" />
                  </span>
                )}

                <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  {/* Mini scan screen */}
                  <div
                    aria-hidden="true"
                    className="relative h-40 overflow-hidden rounded-xl border border-line bg-bg bg-grid p-4"
                  >
                    <div className="space-y-2.5">
                      {screen.rows.map((w, r) => {
                        const isHit = r === screen.hit;
                        return (
                          <div key={r} className="flex items-center gap-2">
                            <span className="h-1.5 w-6 rounded-full bg-faint/50" />
                            <span
                              className={cn(
                                "h-1.5 rounded-full",
                                !isHit && "bg-dim/30",
                                isHit && i === 1 && "bg-alert shadow-[0_0_10px_var(--alert)]",
                                isHit && i === 2 && "bg-neon shadow-[0_0_10px_var(--neon)]",
                              )}
                              style={{ width: `${w}%` }}
                            />
                          </div>
                        );
                      })}
                    </div>
                    {/* Scan line */}
                    <span
                      className="absolute inset-x-0 top-0 h-8 -translate-y-full animate-scan bg-gradient-to-b from-transparent to-neon/25"
                      style={{ animationDelay: `${i * 0.6}s` }}
                    >
                      <span className="absolute inset-x-0 bottom-0 h-px bg-neon shadow-[0_0_12px_var(--neon)]" />
                    </span>
                    {i === 2 && (
                      <span className="absolute right-3 bottom-3 rounded border border-neon/40 bg-bg/90 px-2 py-0.5 font-mono text-[10px] text-neon uppercase">
                        Contained
                      </span>
                    )}
                    {i === 1 && (
                      <span className="absolute right-3 bottom-3 rounded border border-alert/40 bg-bg/90 px-2 py-0.5 font-mono text-[10px] text-alert uppercase">
                        Match · T1059
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 text-neon">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-faint uppercase">Step {i + 1} / 3</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight">{s.step}</h3>
                  <p className="mt-2 flex-1 text-sm text-dim">{s.body}</p>
                  <p className="mt-6 border-t border-line pt-4 font-mono text-sm text-neon">{s.stat}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
