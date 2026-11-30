"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { listSizes, plans, yearlyDiscount } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/effects";

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const [sizeIndex, setSizeIndex] = useState(1);
  const size = listSizes[sizeIndex];
  const contacts = size.contacts.toLocaleString("en-US");

  const price = (base: number) => Math.round(base * size.factor * (yearly ? 1 - yearlyDiscount : 1));

  return (
    <section id="pricing" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="06"
          label="Pricing"
          title="Pay for your list, not your sends."
          description="Unlimited emails on every plan. Slide to your list size — only subscribed contacts count."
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
                  "rounded-full px-5 py-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon",
                  yearly === v ? "bg-neon text-neon-ink" : "text-dim hover:text-text",
                )}
              >
                {v ? `Yearly −${yearlyDiscount * 100}%` : "Monthly"}
              </button>
            ))}
          </div>

          <div className="flex w-full flex-col gap-2 sm:max-w-sm">
            <div className="flex items-baseline justify-between text-sm">
              <label htmlFor="list-size" className="text-dim">
                Contacts
              </label>
              <span className="font-mono font-semibold tabular-nums text-neon" aria-hidden="true">
                {contacts}
              </span>
            </div>
            <input
              id="list-size"
              type="range"
              min={0}
              max={listSizes.length - 1}
              step={1}
              value={sizeIndex}
              onChange={(e) => setSizeIndex(Number(e.target.value))}
              aria-valuetext={`${contacts} contacts`}
              className="h-2 w-full cursor-pointer accent-[var(--neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
            />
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
                  Up to {contacts} contacts · unlimited sends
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
                    "mt-10 flex h-12 items-center justify-center rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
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
