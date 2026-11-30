"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { plans, yearlyDiscount } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/effects";

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const [seats, setSeats] = useState(5);

  const price = (perSeat: number) =>
    Math.round(perSeat * seats * (yearly ? 1 - yearlyDiscount : 1));

  return (
    <section id="pricing" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="05"
          label="Pricing"
          title="Simple pricing that scales with your team."
          description="Pick a plan, choose your team size. Change or cancel any time."
        />

        <Reveal className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:ml-[25%]">
          <div role="radiogroup" aria-label="Billing period" className="inline-flex w-fit rounded-full border border-line bg-surface p-1 text-sm">
            {[false, true].map((v) => (
              <button
                key={String(v)}
                type="button"
                role="radio"
                aria-checked={yearly === v}
                onClick={() => setYearly(v)}
                className={cn(
                  "rounded-full px-5 py-2 font-medium transition-colors",
                  yearly === v ? "bg-neon text-neon-ink" : "text-dim hover:text-text",
                )}
              >
                {v ? `Yearly −${yearlyDiscount * 100}%` : "Monthly"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-dim" id="seats-label">
              Team seats
            </span>
            <div className="flex items-center rounded-full border border-line bg-surface" role="group" aria-labelledby="seats-label">
              <button
                type="button"
                onClick={() => setSeats((s) => Math.max(1, s - 1))}
                aria-label="Remove a seat"
                className="flex size-10 items-center justify-center rounded-full text-dim hover:text-neon"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center font-mono tabular-nums" aria-live="polite">
                {seats}
              </span>
              <button
                type="button"
                onClick={() => setSeats((s) => Math.min(500, s + 1))}
                aria-label="Add a seat"
                className="flex size-10 items-center justify-center rounded-full text-dim hover:text-neon"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8",
                  p.highlight ? "neon-glow border-neon/60 bg-surface-2" : "border-line bg-surface",
                )}
              >
                {p.highlight && (
                  <span className="absolute top-8 right-8 rounded-full bg-neon px-3 py-1 font-mono text-xs font-semibold text-neon-ink uppercase">
                    Popular
                  </span>
                )}
                <p className="font-mono text-xs tracking-widest text-dim uppercase">{p.audience}</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tracking-tight tabular-nums">${price(p.monthly)}</span>
                  <span className="text-sm text-dim">/ month</span>
                </p>
                <p className="mt-1 text-xs text-faint">
                  ${p.monthly} per seat · {seats} {seats === 1 ? "seat" : "seats"}
                  {yearly ? " · billed yearly" : ""}
                </p>
                <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-8 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <Check className="size-4 shrink-0 text-neon" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={cn(
                    "mt-10 flex h-12 items-center justify-center rounded-full text-sm font-semibold transition-all",
                    p.highlight
                      ? "bg-neon text-neon-ink hover:shadow-[0_0_32px_-4px_var(--neon)]"
                      : "border border-line hover:border-neon/60 hover:text-neon",
                  )}
                >
                  Choose {p.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
