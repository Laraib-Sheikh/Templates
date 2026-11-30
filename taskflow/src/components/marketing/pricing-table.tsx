"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { plans } from "@/config/site";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";

export function PricingTable() {
  const [yearly, setYearly] = useState(true);

  return (
    <div>
      <div className="flex justify-center">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="inline-flex rounded-full border border-border bg-muted p-1 text-sm"
        >
          {[
            { label: "Monthly", value: false },
            { label: "Yearly", value: true },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              role="radio"
              aria-checked={yearly === opt.value}
              onClick={() => setYearly(opt.value)}
              className={cn(
                "rounded-full px-4 py-1.5 font-medium transition-colors",
                yearly === opt.value
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {opt.label}
              {opt.value && <span className="ml-1.5 text-xs text-brand">−20%</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-card p-8",
                plan.popular ? "border-brand shadow-lg shadow-brand/10" : "border-border",
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-8 bg-brand text-brand-foreground">
                  Most popular
                </Badge>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight">${price}</span>
                <span className="text-sm text-muted-foreground">/member/mo</span>
              </p>
              <p className="mt-1 h-5 text-xs text-muted-foreground">
                {price > 0 && yearly
                  ? `Billed $${price * 12} per member yearly`
                  : price > 0
                    ? "Billed monthly"
                    : "Free forever"}
              </p>
              <LinkButton
                href={plan.id === "enterprise" ? "/contact" : "/signup"}
                variant={plan.popular ? "primary" : "secondary"}
                className="mt-6 w-full"
              >
                {plan.cta}
              </LinkButton>
              <ul className="mt-8 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="size-4.5 shrink-0 text-brand" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
