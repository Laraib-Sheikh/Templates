"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Radio } from "lucide-react";
import { feedStats, threatEvents, type Severity } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { CountUp, Reveal } from "@/components/effects";

const VISIBLE = 6; // rows shown at once
const INTERVAL = 2600; // ms between new events
const START = 9 * 3600 + 41 * 60 + 7; // fake clock start, in seconds

const severityStyles: Record<Severity, string> = {
  critical: "border-alert/50 bg-alert/15 text-alert",
  high: "border-neon/50 bg-neon/10 text-neon",
  medium: "border-line bg-surface-2 text-text",
  low: "border-line text-dim",
};

/** Deterministic fake timestamp so server and client render the same markup. */
function clock(seq: number) {
  const t = START + seq * 3;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(t / 3600) % 24)}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;
}

export function ThreatFeed() {
  const [tick, setTick] = useState(VISIBLE - 1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Only run while the panel is on screen.
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !paused && !hovered && inView;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((t) => t + 1), INTERVAL);
    return () => window.clearInterval(id);
  }, [running]);

  // Newest first. Every row is derived from the tick counter.
  const rows = Array.from({ length: VISIBLE }, (_, i) => tick - i)
    .filter((seq) => seq >= 0)
    .map((seq) => ({ seq, ...threatEvents[seq % threatEvents.length] }));

  return (
    <section id="threats" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="01"
          label="Live feed"
          title="Your attack surface, narrated in real time."
          description="Every alert arrives triaged, scored and — where it’s safe — already contained. This demo feed cycles sample events."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div
              ref={panelRef}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
                <p className="flex items-center gap-2 font-mono text-xs text-dim uppercase">
                  <Radio className={cn("size-4", running ? "text-neon" : "text-faint")} aria-hidden="true" />
                  {running ? "Streaming" : "Paused"}
                  <span className="hidden text-faint sm:inline">· {tick + 1} events this session</span>
                </p>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-pressed={paused}
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-line px-3 text-xs font-medium text-text transition-colors hover:border-neon/60 hover:text-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
                >
                  {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
                  {paused ? "Resume feed" : "Pause feed"}
                </button>
              </div>

              <ul aria-live="polite" aria-relevant="additions" aria-label="Threat events, newest first" className="divide-y divide-line">
                {rows.map((e) => (
                  <li
                    key={e.seq}
                    className="grid animate-feed-in grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1 px-4 py-3.5 sm:grid-cols-[5.5rem_6rem_1fr_auto] sm:items-center sm:px-5"
                  >
                    <span className="font-mono text-xs text-faint tabular-nums sm:order-none">{clock(e.seq)}</span>
                    <span
                      className={cn(
                        "w-fit justify-self-end rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase sm:justify-self-start",
                        severityStyles[e.severity],
                      )}
                    >
                      {e.severity}
                    </span>
                    <span className="col-span-2 min-w-0 sm:col-span-1">
                      <span className="block truncate text-sm font-medium">{e.title}</span>
                      <span className="block truncate font-mono text-xs text-dim">{e.source}</span>
                    </span>
                    <span className="col-span-2 text-xs text-neon sm:col-span-1 sm:text-right">→ {e.action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4">
            <div className="flex h-full flex-col gap-4">
              {feedStats.map((s) => (
                <div key={s.label} className="flex-1 rounded-2xl border border-line bg-surface p-6">
                  <p className="text-sm text-dim">{s.label}</p>
                  <p className="mt-2 font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
                    <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </p>
                </div>
              ))}
              <div className="rounded-2xl border border-alert/30 bg-alert/5 p-6">
                <p className="font-mono text-xs text-alert uppercase">Critical, last 24h</p>
                <p className="mt-2 text-sm text-dim">
                  2 critical threats detected. Both contained automatically in under 4 seconds.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
