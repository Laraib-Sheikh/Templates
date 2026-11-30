"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { features } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/effects";

export function Features() {
  const [open, setOpen] = useState(0);

  return (
    <section id="platform" className="scroll-mt-24 py-24">
      <Container>
        <SectionHeader
          index="03"
          label="Platform"
          title="One platform for the whole kill chain."
          description="Replace a drawer full of point tools with one sensor, one console and one bill."
        />

        <Reveal className="mt-16 lg:ml-[25%]">
          <ul className="border-t border-line">
            {features.map((f, i) => {
              const isOpen = open === i;
              const panelId = `feature-panel-${i}`;
              return (
                <li key={f.title} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center gap-4 rounded-lg py-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon sm:gap-6"
                  >
                    <span className={cn("font-mono text-sm", isOpen ? "text-neon" : "text-faint")}>
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-2xl font-semibold tracking-tight transition-colors sm:text-4xl",
                        isOpen ? "text-text" : "text-dim group-hover:text-text",
                      )}
                    >
                      {f.title}
                    </span>
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-lg border transition-all",
                        isOpen ? "rotate-45 border-neon bg-neon text-neon-ink" : "border-line text-dim",
                      )}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-8 sm:grid-cols-2 sm:pl-12">
                        <p className="text-dim">{f.body}</p>
                        <ul className="space-y-2">
                          {f.points.map((p) => (
                            <li key={p} className="flex items-center gap-3 text-sm">
                              <Check className="size-4 text-neon" aria-hidden="true" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
