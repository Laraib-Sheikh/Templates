"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { plans, pricingUnit, yearlyDiscount } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/effects";

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const [seats, setSeats] = useState(pricingUnit.default);

  const price = (perSeat: number) =>
    Math.round(perSeat * seats * (yearly ? 1 - yearlyDiscount : 1));

  return (
    <section id="pricing" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="04"
          label="Pricing"
          title="Priced per endpoint. No surprise invoices."
          description="Every plan includes unlimited users, cloud accounts and identity connectors."
        />

        <Reveal className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:ml-[25%]">
          <div role="radiogroup" aria-label="Billing period" className="inline-flex w-fit rounded-lg border border-line bg-surface p-1 text-sm">
            {[false, true].map((v) => (
              <button
                key={String(v)}
                type="button"
                role="radio"
                aria-checked={yearly === v}
                onClick={() => setYearly(v)}
                className={cn(
                  "rounded-md px-5 py-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon",
                  yearly === v ? "bg-neon text-neon-ink" : "text-dim hover:text-text",
                )}
              >
                {v ? `Yearly −${yearlyDiscount * 100}%` : "Monthly"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-dim" id="seats-label">
              Protected endpoints
            </span>
            <div className="flex items-center rounded-lg border border-line bg-surface" role="group" aria-labelledby="seats-label">
              <button
                type="button"
                onClick={() => setSeats((s) => Math.max(pricingUnit.step, s - pricingUnit.step))}
                aria-label={`Remove ${pricingUnit.step} ${pricingUnit.plural}`}
                className="flex size-10 items-center justify-center rounded-md text-dim hover:text-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-14 text-center font-mono tabular-nums" aria-live="polite">
                {seats}
              </span>
              <button
                type="button"
                onClick={() => setSeats((s) => Math.min(pricingUnit.max, s + pricingUnit.step))}
                aria-label={`Add ${pricingUnit.step} ${pricingUnit.plural}`}
                className="flex size-10 items-center justify-center rounded-md text-dim hover:text-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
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
                  "relative flex h-full flex-col rounded-2xl border p-6 sm:p-8",
                  p.highlight ? "neon-glow border-neon/60 bg-surface-2" : "border-line bg-surface",
                )}
              >
                {p.highlight && (
                  <span className="absolute top-6 right-6 rounded bg-neon sm:top-8 sm:right-8 px-3 py-1 font-mono text-xs font-semibold text-neon-ink uppercase">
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
                  ${p.monthly} per {pricingUnit.singular} · {seats} {pricingUnit.plural}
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
                    "mt-10 flex h-12 items-center justify-center rounded-lg text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                    p.highlight
                      ? "bg-neon text-neon-ink hover:shadow-[0_0_32px_-4px_var(--neon)]"
                      : "border border-line hover:border-neon/60 hover:text-neon",
                  )}
                >
                  Start with {p.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
