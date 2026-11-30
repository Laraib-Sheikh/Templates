import {
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  FilePlus,
  Send,
} from "lucide-react";
import { cashflow, expenseBudgets, invoices, kpis, recentActivity } from "@/lib/data";
import { cn, formatCurrency, formatDate, formatMoney } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { CashflowChart } from "@/components/dashboard/cashflow-chart";

const activityIcon = { in: ArrowDownLeft, out: ArrowUpRight, sent: Send } as const;
const activityTone = {
  in: "bg-success/10 text-success",
  out: "bg-accent-soft text-accent",
  sent: "bg-brand-soft text-brand",
} as const;

export default function DashboardPage() {
  const due = invoices
    .filter((i) => i.status !== "Paid")
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 4);
  const topCategories = expenseBudgets.slice(0, 4);
  const totalSpent = expenseBudgets.reduce((sum, c) => sum + c.spent, 0);

  return (
    <>
      <PageHeader
        title="Overview"
        description="Your cash position for November 2026."
        actions={
          <>
            <Button variant="secondary">
              <Download className="size-4" aria-hidden="true" /> Export
            </Button>
            <LinkButton href="/dashboard/invoices">
              <FilePlus className="size-4" aria-hidden="true" /> New invoice
            </LinkButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => {
          const up = k.change >= 0;
          const good = k.invertGood ? !up : up;
          const Arrow = up ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={k.label} className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{k.label}</p>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold",
                    good ? "bg-success/10 text-success" : "bg-danger/10 text-danger",
                  )}
                >
                  <Arrow className="size-3.5" aria-hidden="true" />
                  {up ? "+" : ""}
                  {k.change}%<span className="sr-only"> vs last month</span>
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight">{formatCurrency(k.value)}</p>
              <p className="mt-1 text-xs text-muted-foreground">{k.note}</p>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-semibold">Cash flow</h2>
              <p className="text-sm text-muted-foreground">Income vs expenses, 2026</p>
            </div>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded bg-brand" aria-hidden="true" /> Income
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded border-t-2 border-dashed border-accent" aria-hidden="true" />{" "}
                Expenses
              </span>
            </div>
          </div>
          <CashflowChart data={cashflow} />
        </Card>

        <Card className="p-5">
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">Where money went</h2>
            <span className="text-sm font-semibold">{formatCurrency(totalSpent)}</span>
          </div>
          <p className="text-sm text-muted-foreground">Top expense categories this month</p>
          <ul className="mt-6 space-y-5">
            {topCategories.map((c) => {
              const pct = Math.round((c.spent / totalSpent) * 100);
              return (
                <li key={c.category}>
                  <div className="flex justify-between text-sm">
                    <span>{c.category}</span>
                    <span className="font-medium">
                      {formatCurrency(c.spent)}{" "}
                      <span className="font-normal text-muted-foreground">· {pct}%</span>
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-sm bg-muted">
                    <div className="h-2 rounded-sm bg-accent" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
          <LinkButton href="/dashboard/expenses" variant="secondary" size="sm" className="mt-6 w-full">
            View all expenses
          </LinkButton>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between border-b border-border p-5">
            <h2 className="font-semibold">Awaiting payment</h2>
            <LinkButton href="/dashboard/invoices" variant="ghost" size="sm">
              All invoices
            </LinkButton>
          </div>
          <ul className="divide-y divide-border">
            {due.map((inv) => (
              <li key={inv.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{inv.client}</p>
                  <p className="text-muted-foreground">
                    {inv.id} · due {formatDate(inv.due)}
                  </p>
                </div>
                <Badge tone={inv.status === "Overdue" ? "danger" : "warning"}>{inv.status}</Badge>
                <span className="w-24 text-right font-semibold">{formatMoney(inv.amount)}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="border-b border-border p-5 font-semibold">Recent activity</h2>
          <ul className="divide-y divide-border">
            {recentActivity.map((a) => {
              const Icon = activityIcon[a.kind];
              return (
                <li key={a.what} className="flex items-center gap-3 px-5 py-3 text-sm">
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-md",
                      activityTone[a.kind],
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{a.what}</p>
                    <p className="truncate text-muted-foreground">
                      {a.detail} · {a.when}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 font-semibold",
                      a.kind === "in" && "text-success",
                      a.kind === "out" && "text-accent",
                    )}
                  >
                    {a.kind === "in" ? "+" : a.kind === "out" ? "−" : ""}
                    {formatMoney(a.amount)}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </>
  );
}
