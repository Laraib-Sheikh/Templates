"use client";

import { useState, useTransition } from "react";
import { Check } from "lucide-react";
import { changePlan } from "@/app/actions/account";
import type { Plan } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function PlanSwitcher({
  plans,
  current,
  cycle: initialCycle,
}: {
  plans: Plan[];
  current: string;
  cycle: "monthly" | "yearly";
}) {
  const [cycle, setCycle] = useState(initialCycle);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  function choose(plan: Plan) {
    const price = cycle === "yearly" ? plan.yearly : plan.monthly;
    if (!confirm(`Switch to ${plan.name} (${price ? `$${price}/month, billed ${cycle}` : "free"})?`)) return;
    startTransition(async () => {
      const res = await changePlan(plan.id, cycle);
      setMessage(res.ok ? { ok: true, text: res.message ?? "Plan updated." } : { ok: false, text: res.error ?? "Couldn’t change plan." });
    });
  }

  return (
    <div className="mt-8 border-t border-border pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold">Change plan</h3>
        <div className="inline-flex rounded-full border border-border p-1 text-sm" role="group" aria-label="Billing cycle">
          {(["monthly", "yearly"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cycle === c}
              onClick={() => setCycle(c)}
              className={cn("rounded-full px-3 py-1 font-medium capitalize", cycle === c ? "bg-brand text-brand-foreground" : "text-muted-foreground")}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {plans.map((p) => {
          const isCurrent = p.id === current && cycle === initialCycle;
          const price = cycle === "yearly" ? p.yearly : p.monthly;
          return (
            <div key={p.id} className={cn("rounded-xl border p-4", isCurrent ? "border-brand bg-brand-soft/40" : "border-border")}>
              <p className="font-semibold">{p.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{price ? `$${price}/month` : "Free"}</p>
              {isCurrent ? (
                <p className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand">
                  <Check className="size-4" aria-hidden="true" /> Current plan
                </p>
              ) : (
                <Button size="sm" variant="secondary" className="mt-3" disabled={pending} onClick={() => choose(p)}>
                  Switch
                </Button>
              )}
            </div>
          );
        })}
      </div>
      {message && (
        <p className={cn("mt-3 text-sm", message.ok ? "text-success" : "text-danger")} role="status">
          {message.text}
        </p>
      )}
    </div>
  );
}
