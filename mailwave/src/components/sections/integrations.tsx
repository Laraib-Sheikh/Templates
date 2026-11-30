"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { integrationCategories, integrations, type IntegrationCategory } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/effects";

export function Integrations() {
  const [category, setCategory] = useState<IntegrationCategory>("All");
  const shown = category === "All" ? integrations : integrations.filter((i) => i.category === category);

  return (
    <section id="integrations" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="03"
          label="Integrations"
          title="Plugs into the stack you already run."
          description="Sync customers, orders and events from 120+ tools. Every integration is two-way and set up in a couple of clicks."
        />

        <Reveal className="mt-12 lg:ml-[25%]">
          <div role="group" aria-label="Filter integrations by category" className="flex flex-wrap gap-2">
            {integrationCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                  category === c
                    ? "border-neon bg-neon font-medium text-neon-ink"
                    : "border-line text-dim hover:border-faint hover:text-text",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          {shown.map((tool) => (
            <li
              key={tool.name}
              className="group flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-neon/50"
            >
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold"
                style={{
                  background: `linear-gradient(135deg, hsl(${tool.hue} 90% 62% / 0.25), hsl(${tool.hue + 40} 90% 55% / 0.1))`,
                  color: `hsl(${tool.hue} 95% 75%)`,
                  boxShadow: `inset 0 0 0 1px hsl(${tool.hue} 90% 65% / 0.35)`,
                }}
              >
                {tool.name.slice(0, 2)}
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold">{tool.name}</h3>
                <p className="font-mono text-[11px] text-faint uppercase">{tool.category}</p>
                <p className="mt-2 text-sm text-dim">{tool.body}</p>
              </div>
            </li>
          ))}
          <li className="flex items-center justify-center rounded-2xl border border-dashed border-line p-5 text-sm text-dim">
            <Plus className="mr-2 size-4 text-neon" aria-hidden="true" />
            108 more, plus a REST API & webhooks
          </li>
        </ul>
      </Container>
    </section>
  );
}
