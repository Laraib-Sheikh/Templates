"use client";

import { useState } from "react";
import { Clock, GitBranch, Mail, Zap, type LucideIcon } from "lucide-react";
import { automation, manifesto, type FlowNode } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal, ScrollText } from "@/components/effects";

export function Manifesto() {
  return (
    <section className="py-28 sm:py-40">
      <Container>
        <ScrollText
          text={manifesto}
          className="mx-auto max-w-5xl text-center text-3xl leading-tight font-semibold tracking-tight sm:text-5xl"
        />
      </Container>
    </section>
  );
}

const icons: Record<FlowNode["kind"], LucideIcon> = {
  trigger: Zap,
  wait: Clock,
  condition: GitBranch,
  email: Mail,
};

/** Which nodes sit on the path leading to each node (used to light up connectors). */
const pathTo: Record<string, string[]> = {
  trigger: ["trigger"],
  wait: ["trigger", "wait"],
  condition: ["trigger", "wait", "condition"],
  yes: ["trigger", "wait", "condition", "yes"],
  no: ["trigger", "wait", "condition", "no"],
};

export function Automation() {
  const { nodes } = automation;
  const [active, setActive] = useState<keyof typeof nodes>("condition");
  const current = nodes[active];
  const lit = pathTo[active];
  const CurrentIcon = icons[current.kind];

  const node = (key: keyof typeof nodes) => (
    <FlowNodeButton
      node={nodes[key]}
      active={active === key}
      onActivate={() => setActive(key)}
    />
  );

  return (
    <section id="automations" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="01"
          label="Automations"
          title="Build journeys like you’d sketch them."
          description="Drop in a trigger, add waits and conditions, and let MailWave send the right email to every subscriber. Hover or tab through the flow to explore it."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          {/* Canvas */}
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-5 sm:p-10">
              <div className="absolute inset-0 bg-dots opacity-70" aria-hidden="true" />
              <div className="relative flex items-center justify-between">
                <p className="font-mono text-xs tracking-widest text-dim uppercase">{automation.name}</p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neon/30 bg-neon/10 px-2.5 py-1 text-xs text-neon">
                  <span className="size-1.5 rounded-full bg-neon animate-pulse-dot" aria-hidden="true" />
                  Live
                </span>
              </div>

              <ol className="relative mx-auto mt-8 flex max-w-md flex-col items-center" aria-label={`${automation.name} automation steps`}>
                <li className="w-full max-w-64">{node("trigger")}</li>
                <Connector lit={lit.includes("wait")} />
                <li className="w-full max-w-64">{node("wait")}</li>
                <Connector lit={lit.includes("condition")} />
                <li className="w-full max-w-64">{node("condition")}</li>
                <li aria-hidden="true" className="w-full">
                  <Branch left={lit.includes("yes")} right={lit.includes("no")} />
                </li>
                <li className="grid w-full grid-cols-2 gap-3">
                  <div>
                    <p className="mb-2 text-center font-mono text-[11px] text-neon uppercase">Yes</p>
                    {node("yes")}
                  </div>
                  <div>
                    <p className="mb-2 text-center font-mono text-[11px] text-dim uppercase">No</p>
                    {node("no")}
                  </div>
                </li>
              </ol>
            </div>
          </Reveal>

          {/* Inspector */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs tracking-widest text-faint uppercase">Step inspector</p>
              <div aria-live="polite" className="mt-6 flex flex-1 flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-neon text-neon-ink">
                    <CurrentIcon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-dim">{current.label}</p>
                    <h3 className="text-2xl font-semibold tracking-tight">{current.title}</h3>
                  </div>
                </div>
                <p className="mt-6 text-dim">{current.detail}</p>
                <div className="mt-auto pt-10">
                  <div className="flex items-baseline gap-2 border-t border-line pt-6">
                    <span className="text-4xl font-semibold tracking-tight text-neon text-glow">{current.metric.value}</span>
                    <span className="text-sm text-dim">{current.metric.label}</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function FlowNodeButton({
  node,
  active,
  onActivate,
}: {
  node: FlowNode;
  active: boolean;
  onActivate: () => void;
}) {
  const Icon = icons[node.kind];
  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={active}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl border bg-bg/90 p-3 text-left backdrop-blur transition-all duration-300",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        active ? "neon-glow border-neon/70 -translate-y-0.5" : "border-line hover:border-faint",
      )}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors",
          active ? "bg-neon text-neon-ink" : "bg-surface-2 text-dim",
          node.kind === "condition" && !active && "text-wave-2",
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[10px] tracking-wider text-faint uppercase">{node.label}</span>
        <span className="block truncate text-sm font-medium">{node.title}</span>
      </span>
    </button>
  );
}

/** Short vertical connector with dashes that flow downward when lit. */
function Connector({ lit }: { lit: boolean }) {
  return (
    <li aria-hidden="true" className="relative h-10 w-0.5">
      <span className="absolute inset-0 bg-line" />
      <span
        className={cn(
          "absolute inset-0 flow-line animate-flow-down transition-opacity duration-300",
          lit ? "opacity-100" : "opacity-0",
        )}
      />
    </li>
  );
}

/** Splits one line into two (yes / no). Stretches with the container. */
function Branch({ left, right }: { left: boolean; right: boolean }) {
  const paths = [
    { d: "M50 0 V20 Q50 26 44 26 H31 Q25 26 25 32 V48", on: left },
    { d: "M50 0 V20 Q50 26 56 26 H69 Q75 26 75 32 V48", on: right },
  ];
  return (
    <svg viewBox="0 0 100 48" preserveAspectRatio="none" className="h-12 w-full">
      {paths.map((p) => (
        <g key={p.d}>
          <path d={p.d} fill="none" stroke="var(--line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path
            d={p.d}
            fill="none"
            stroke="var(--neon)"
            strokeWidth="2"
            strokeDasharray="6 10"
            vectorEffect="non-scaling-stroke"
            className={cn("animate-dash transition-opacity duration-300", p.on ? "opacity-100" : "opacity-0")}
          />
        </g>
      ))}
    </svg>
  );
}
