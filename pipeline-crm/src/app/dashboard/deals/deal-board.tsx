"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trophy } from "lucide-react";
import { initials, type Deal, type Stage } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const stageAccent: Record<Stage, string> = {
  Lead: "bg-muted-foreground",
  Qualified: "bg-brand/60",
  Proposal: "bg-brand",
  Won: "bg-success",
};

function total(list: Deal[]) {
  return list.reduce((sum, d) => sum + d.value, 0);
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function DealBoard({ initialDeals, stages }: { initialDeals: Deal[]; stages: Stage[] }) {
  const [deals, setDeals] = useState(initialDeals);
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<Stage | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const open = deals.filter((d) => d.stage !== "Won");

  function move(id: string, stage: Stage) {
    const deal = deals.find((d) => d.id === id);
    if (!deal || deal.stage === stage) return;
    // TODO: persist the stage change to your database.
    setDeals((list) => list.map((d) => (d.id === id ? { ...d, stage } : d)));
    setAnnouncement(`${deal.company} moved to ${stage}`);
  }

  return (
    <>
      <dl className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Open deals", value: String(open.length) },
          { label: "Open value", value: formatCurrency(total(open)) },
          { label: "Won", value: formatCurrency(total(deals.filter((d) => d.stage === "Won"))) },
          {
            label: "Avg. deal size",
            value: formatCurrency(deals.length ? total(deals) / deals.length : 0),
          },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4">
            <dt className="text-xs text-muted-foreground">{s.label}</dt>
            <dd className="mt-1 text-xl font-bold tracking-tight tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="-mx-4 relative overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
        <div className="grid min-w-[68rem] grid-cols-4 gap-4">
          {stages.map((stage, stageIndex) => {
            const cards = deals.filter((d) => d.stage === stage);
            return (
              <section
                key={stage}
                aria-labelledby={`stage-${stage}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOver(stage);
                }}
                onDragLeave={() => setOver((s) => (s === stage ? null : s))}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData("text/plain");
                  if (id) move(id, stage);
                  setOver(null);
                  setDragging(null);
                }}
                className={cn(
                  "flex flex-col rounded-xl border border-border bg-muted/60 p-3 transition-colors",
                  over === stage && "border-brand bg-brand-soft",
                )}
              >
                <header className="flex items-center gap-2 px-1 pb-3">
                  <span className={cn("size-2.5 rounded-full", stageAccent[stage])} aria-hidden="true" />
                  <h2 id={`stage-${stage}`} className="font-semibold">
                    {stage}
                  </h2>
                  <span className="rounded-full bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    <span className="sr-only">Deals: </span>
                    {cards.length}
                  </span>
                  <span className="ml-auto text-sm font-semibold tabular-nums">
                    <span className="sr-only">Total value: </span>
                    {formatCurrency(total(cards))}
                  </span>
                </header>

                <ul className="flex flex-1 flex-col gap-3">
                  {cards.map((d) => (
                    <li
                      key={d.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", d.id);
                        e.dataTransfer.effectAllowed = "move";
                        setDragging(d.id);
                      }}
                      onDragEnd={() => setDragging(null)}
                      className={cn(
                        "cursor-grab rounded-lg border border-border bg-card p-3 shadow-sm transition-opacity active:cursor-grabbing",
                        dragging === d.id && "opacity-50",
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{d.company}</p>
                          <p className="truncate text-sm text-muted-foreground">{d.title}</p>
                        </div>
                        <span
                          className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-brand-foreground"
                          title={d.owner}
                        >
                          <span aria-hidden="true">{initials(d.owner)}</span>
                          <span className="sr-only">Owner: {d.owner}</span>
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="font-semibold text-brand tabular-nums">
                          {formatCurrency(d.value)}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          {stage === "Won" && <Trophy className="size-3.5 text-success" aria-hidden="true" />}
                          {stage === "Won" ? "Closed" : "Close"} {formatDate(d.closeDate)}
                        </span>
                      </div>
                      <div className="mt-3 flex justify-end gap-1 border-t border-border pt-2">
                        <button
                          type="button"
                          disabled={stageIndex === 0}
                          onClick={() => move(d.id, stages[stageIndex - 1])}
                          aria-label={`Move ${d.company} back to ${stages[stageIndex - 1] ?? "previous stage"}`}
                          className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
                        >
                          <ChevronLeft className="size-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={stageIndex === stages.length - 1}
                          onClick={() => move(d.id, stages[stageIndex + 1])}
                          aria-label={`Move ${d.company} to ${stages[stageIndex + 1] ?? "next stage"}`}
                          className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
                        >
                          <ChevronRight className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                  {cards.length === 0 && (
                    <li className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                      No deals in this stage
                    </li>
                  )}
                </ul>

                {stage === "Lead" && (
                  <Button variant="ghost" size="sm" className="mt-3 w-full">
                    <Plus className="size-4" aria-hidden="true" /> Add deal
                  </Button>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
