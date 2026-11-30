import type { Metadata } from "next";
import { Camera, Paperclip, Plus, TriangleExclamationPoint } from "lucide-react";
import { categoryColors, expenseBudgets, expenses } from "@/lib/data";
import { cn, formatCurrency, formatDate, formatMoney } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";

export const metadata: Metadata = { title: "Expenses" };

export default function ExpensesPage() {
  const total = expenseBudgets.reduce((sum, c) => sum + c.spent, 0);
  const budget = expenseBudgets.reduce((sum, c) => sum + c.budget, 0);
  const largest = Math.max(...expenseBudgets.map((c) => Math.max(c.spent, c.budget)));
  const missingReceipts = expenses.filter((e) => !e.receipt).length;

  return (
    <>
      <PageHeader
        title="Expenses"
        description="November 2026 · every receipt, categorized and ready for tax time."
        actions={
          <>
            <Button variant="secondary">
              <Camera className="size-4" aria-hidden="true" /> Scan receipt
            </Button>
            <Button>
              <Plus className="size-4" aria-hidden="true" /> Add expense
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-5">
        <Card className="p-5 xl:col-span-3">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-semibold">Spending by category</h2>
              <p className="text-sm text-muted-foreground">Actual vs monthly budget</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-semibold tracking-tight">{formatMoney(total)}</p>
              <p className="text-xs text-muted-foreground">
                of {formatCurrency(budget)} budget · {Math.round((total / budget) * 100)}% used
              </p>
            </div>
          </div>

          {/* Stacked share bar */}
          <div className="mt-6 flex h-3 overflow-hidden rounded-sm" aria-hidden="true">
            {expenseBudgets.map((c) => (
              <span
                key={c.category}
                className={categoryColors[c.category]}
                style={{ width: `${(c.spent / total) * 100}%` }}
              />
            ))}
          </div>

          <ul className="mt-6 space-y-5">
            {expenseBudgets.map((c) => {
              const over = c.spent > c.budget;
              const share = Math.round((c.spent / total) * 100);
              return (
                <li key={c.category}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={cn("size-2.5 rounded-sm", categoryColors[c.category])} aria-hidden="true" />
                      {c.category}
                      {over && (
                        <Badge tone="danger">
                          <TriangleExclamationPoint className="size-3" aria-hidden="true" /> Over budget
                        </Badge>
                      )}
                    </span>
                    <span className="text-right">
                      <span className="font-semibold">{formatMoney(c.spent)}</span>
                      <span className="text-muted-foreground"> · {share}%</span>
                    </span>
                  </div>
                  <div
                    className="relative mt-2 h-2.5 rounded-sm bg-muted"
                    role="meter"
                    aria-label={`${c.category}: ${formatMoney(c.spent)} of ${formatCurrency(c.budget)} budget`}
                    aria-valuenow={c.spent}
                    aria-valuemin={0}
                    aria-valuemax={Math.max(c.budget, c.spent)}
                  >
                    <div
                      className={cn("h-2.5 rounded-sm", over ? "bg-danger" : categoryColors[c.category])}
                      style={{ width: `${(c.spent / largest) * 100}%` }}
                    />
                    <span
                      className="absolute -top-1 h-4.5 w-0.5 rounded bg-foreground/60"
                      style={{ left: `${(c.budget / largest) * 100}%` }}
                      title={`Budget ${formatCurrency(c.budget)}`}
                      aria-hidden="true"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-block h-3 w-0.5 rounded bg-foreground/60" aria-hidden="true" />
            Marker shows the monthly budget for each category
          </p>
        </Card>

        <div className="grid gap-4 xl:col-span-2">
          <Card className="p-5">
            <h2 className="font-semibold">This month</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Transactions</dt>
                <dd className="mt-1 text-xl font-semibold">{expenses.length}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Average</dt>
                <dd className="mt-1 text-xl font-semibold">{formatCurrency(total / expenses.length)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tax deductible</dt>
                <dd className="mt-1 text-xl font-semibold">{formatCurrency(total * 0.86)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Budget left</dt>
                <dd className="mt-1 text-xl font-semibold">{formatCurrency(budget - total)}</dd>
              </div>
            </dl>
          </Card>
          <Card className="flex items-start gap-3 border-accent/40 bg-accent-soft p-5">
            <Paperclip className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="font-semibold">
                {missingReceipts} {missingReceipts === 1 ? "receipt" : "receipts"} missing
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Attach them now so your accountant doesn’t have to chase you in April.
              </p>
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-4">
        <h2 className="border-b border-border p-5 font-semibold">Recent expenses</h2>
        <ul className="divide-y divide-border">
          {expenses.map((e) => (
            <li key={e.id} className="flex items-center gap-3 px-5 py-3 text-sm">
              <span
                className={cn("h-9 w-1 shrink-0 rounded-full", categoryColors[e.category])}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{e.merchant}</p>
                <p className="truncate text-muted-foreground">
                  {e.category} · {formatDate(e.date)}
                  <span className="hidden sm:inline"> · {e.method}</span>
                </p>
              </div>
              {e.receipt ? (
                <Badge tone="neutral" className="hidden sm:inline-flex">
                  <Paperclip className="size-3" aria-hidden="true" /> Receipt
                </Badge>
              ) : (
                <Badge tone="warning" className="hidden sm:inline-flex">
                  No receipt
                </Badge>
              )}
              <span className="w-24 shrink-0 text-right font-semibold">−{formatMoney(e.amount)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
