import type { Metadata } from "next";
import { CreditCard, Download, Receipt } from "lucide-react";
import { plans } from "@/config/site";
import { formatIso } from "@/lib/dates";
import { formatCurrency } from "@/lib/utils";
import { requireBusiness } from "@/lib/server/auth";
import { getInvoices, getUsage } from "@/lib/server/queries";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { PlanSwitcher } from "./plan-switcher";

export const metadata: Metadata = { title: "Billing" };

function limitLabel(n: number) {
  return Number.isFinite(n) ? n.toLocaleString() : "Unlimited";
}

export default async function BillingPage() {
  const { business } = await requireBusiness();
  const plan = plans.find((p) => p.id === business.plan) ?? plans[0];
  const [usage, invoices] = await Promise.all([getUsage(business.id), getInvoices(business.id)]);
  const price = business.billingCycle === "yearly" ? plan.yearly : plan.monthly;

  const meters = [
    { label: "Staff calendars", used: usage.staff, limit: plan.limits.staff },
    { label: "Bookings this month", used: usage.bookings, limit: plan.limits.bookingsPerMonth },
  ];

  return (
    <>
      <PageHeader title="Billing" description="Manage your plan, payment method and invoices." />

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
              <span className="text-3xl font-bold">${price}</span>
              <span className="text-sm text-muted-foreground">/month{price ? `, billed ${business.billingCycle}` : ""}</span>
            </p>
          </div>
          <div className="mt-6 space-y-4">
            {meters.map((u) => {
              const pct = Number.isFinite(u.limit) ? Math.min(100, Math.round((u.used / u.limit) * 100)) : 0;
              return (
                <div key={u.label}>
                  <div className="flex justify-between text-sm">
                    <span>{u.label}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {u.used.toLocaleString()} / {limitLabel(u.limit)}
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-muted">
                    <div className={pct >= 90 ? "h-2 rounded-full bg-danger" : "h-2 rounded-full bg-brand"} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <PlanSwitcher plans={plans} current={plan.id} cycle={business.billingCycle} />
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold">Payment method</h2>
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-dashed border-border p-4">
            <div className="flex h-9 w-12 items-center justify-center rounded-md bg-muted">
              <CreditCard className="size-5 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="text-sm">
              <p className="font-medium">No card on file</p>
              <p className="text-muted-foreground">Payments aren’t connected yet.</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Connect a payment provider such as Stripe in <code className="font-mono">changePlan</code> (
            <code className="font-mono">src/app/actions/account.ts</code>) to charge for paid plans.
          </p>
        </Card>
      </div>

      <Card className="mt-4">
        <h2 className="border-b border-border p-5 font-semibold">Invoices</h2>
        {invoices.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <Receipt className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">No invoices yet</p>
            <p className="text-sm text-muted-foreground">Invoices appear here once you’re on a paid plan.</p>
          </div>
        ) : (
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
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="px-5 py-3 font-medium">{inv.id}</td>
                    <td className="px-5 py-3 text-muted-foreground">{formatIso(inv.date, { month: "short", day: "numeric", year: "numeric" })}</td>
                    <td className="px-5 py-3">
                      <Badge tone={inv.status === "Paid" ? "success" : "neutral"}>{inv.status}</Badge>
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums">{formatCurrency(inv.amount)}</td>
                    <td className="px-5 py-3 text-right">
                      <a
                        href={`/dashboard/billing/invoices/${inv.id}`}
                        download
                        aria-label={`Download ${inv.id}`}
                        className="inline-flex rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <Download className="size-4" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
