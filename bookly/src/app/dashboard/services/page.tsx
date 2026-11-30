import type { Metadata } from "next";
import { Clock, MoreHorizontal, Plus, Wallet } from "lucide-react";
import { formatDuration, serviceColors, services } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";

export const metadata: Metadata = { title: "Services" };

const categories = ["Cut & style", "Color", "Treatments"] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        description="What clients can book, how long it takes and what it costs."
        actions={
          <LinkButton href="/dashboard/services">
            <Plus className="size-4" aria-hidden="true" /> Add service
          </LinkButton>
        }
      />

      <div className="space-y-10">
        {categories.map((category, ci) => {
          const items = services.filter((s) => s.category === category);
          return (
            <section key={category} aria-labelledby={`cat-${ci}`}>
              <h2 id={`cat-${ci}`} className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {category} <span className="font-normal">({items.length})</span>
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((s) => (
                  <Card key={s.id} className={cn("flex flex-col overflow-hidden", !s.active && "opacity-70")}>
                    <div className={cn("h-1.5 border-b", serviceColors[s.color])} aria-hidden="true" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-semibold">{s.name}</h3>
                        <button
                          type="button"
                          aria-label={`More options for ${s.name}`}
                          className="-mt-1 -mr-2 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <MoreHorizontal className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1 flex-1 text-sm text-muted-foreground">{s.description}</p>

                      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded-lg bg-muted/60 p-3">
                          <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="size-3.5" aria-hidden="true" /> Duration
                          </dt>
                          <dd className="mt-1 font-semibold">{formatDuration(s.duration)}</dd>
                        </div>
                        <div className="rounded-lg bg-muted/60 p-3">
                          <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Wallet className="size-3.5" aria-hidden="true" /> Price
                          </dt>
                          <dd className="mt-1 font-semibold tabular-nums">{formatCurrency(s.price)}</dd>
                        </div>
                      </dl>

                      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                        <Badge tone={s.active ? "success" : "neutral"}>{s.active ? "Bookable online" : "Hidden"}</Badge>
                        {s.deposit ? <Badge>{formatCurrency(s.deposit)} deposit</Badge> : null}
                        <span className="ml-auto text-muted-foreground">
                          {s.bookingsThisMonth} bookings this month
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
