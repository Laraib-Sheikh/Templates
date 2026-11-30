import type { Metadata } from "next";
import { CreditCard, Download } from "lucide-react";
import { currentUser, subscriptionInvoices } from "@/lib/data";
import { plans } from "@/config/site";
import { formatCurrency } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";

export const metadata: Metadata = { title: "Billing" };

export default function BillingPage() {
  const plan = plans.find((p) => p.name === currentUser.plan) ?? plans[1];
  const usage = [
    { label: "Invoices sent this month", used: 14, limit: "Unlimited", pct: 0 },
    { label: "Receipt scans", used: 186, limit: "500", pct: 37 },
    { label: "Document storage (GB)", used: 3.2, limit: "5 GB", pct: 64 },
  ];

  return (
    <>
      <PageHeader title="Billing" description="Manage your Ledgerly plan, payment method and receipts." />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold">{plan.name} plan</h2>
                <Badge>Current</Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
            </div>
            <p className="text-right">
              <span className="text-3xl font-bold">${plan.monthly}</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </p>
          </div>
          <div className="mt-6 space-y-4">
            {usage.map((u) => (
              <div key={u.label}>
                <div className="flex justify-between text-sm">
                  <span>{u.label}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {u.used.toLocaleString()} / {u.limit}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-brand" style={{ width: `${u.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <LinkButton href="/pricing">Upgrade plan</LinkButton>
            <Button variant="ghost">Cancel subscription</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold">Payment method</h2>
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-border p-4">
            <div className="flex h-9 w-12 items-center justify-center rounded-md bg-muted">
              <CreditCard className="size-5 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="text-sm">
              <p className="font-medium">Visa ending in 4242</p>
              <p className="text-muted-foreground">Expires 08/2028</p>
            </div>
          </div>
          <Button variant="secondary" className="mt-4 w-full">
            Update payment method
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            Next charge of {formatCurrency(plan.monthly)} on December 1, 2026.
          </p>
        </Card>
      </div>

      <Card className="mt-4">
        <h2 className="border-b border-border p-5 font-semibold">Subscription receipts</h2>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th scope="col" className="px-5 py-3 font-medium">Invoice</th>
                <th scope="col" className="px-5 py-3 font-medium">Date</th>
                <th scope="col" className="px-5 py-3 font-medium">Status</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Amount</th>
                <th scope="col" className="px-5 py-3"><span className="sr-only">Download</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {subscriptionInvoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="px-5 py-3 font-medium">{inv.id}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {new Date(inv.date + "T00:00:00").toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone="success">{inv.status}</Badge>
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums">{formatCurrency(inv.amount)}</td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      aria-label={`Download ${inv.id}`}
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <Download className="size-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
