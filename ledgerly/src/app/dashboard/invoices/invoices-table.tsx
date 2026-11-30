"use client";

import { useMemo, useState } from "react";
import { Download, FileSearch, Search } from "lucide-react";
import type { Invoice, InvoiceStatus } from "@/lib/data";
import { cn, formatDate, formatMoney } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/primitives";

const tabs: ("All" | InvoiceStatus)[] = ["All", "Paid", "Pending", "Overdue"];
const tone = { Paid: "success", Pending: "warning", Overdue: "danger" } as const;

export function InvoicesTable({ invoices }: { invoices: Invoice[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof tabs)[number]>("All");

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: invoices.length };
    for (const inv of invoices) c[inv.status] = (c[inv.status] ?? 0) + 1;
    return c;
  }, [invoices]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return invoices.filter(
      (inv) =>
        (status === "All" || inv.status === status) &&
        (!q ||
          inv.client.toLowerCase().includes(q) ||
          inv.id.toLowerCase().includes(q) ||
          inv.project.toLowerCase().includes(q)),
    );
  }, [invoices, query, status]);

  const total = rows.reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <Card>
      <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter invoices by status"
          className="flex gap-1 relative overflow-x-auto rounded-md bg-muted p-1"
        >
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={status === t}
              onClick={() => setStatus(t)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                status === t
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t}
              <span
                className={cn(
                  "rounded px-1.5 text-xs",
                  status === t ? "bg-brand-soft text-brand" : "bg-background/60",
                )}
              >
                {counts[t] ?? 0}
              </span>
            </button>
          ))}
        </div>
        <div className="relative w-full md:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client, project or number"
            aria-label="Search invoices"
            className="h-9 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs tracking-wide text-muted-foreground uppercase">
              <th scope="col" className="px-4 py-3 font-medium">Invoice</th>
              <th scope="col" className="px-4 py-3 font-medium">Client</th>
              <th scope="col" className="px-4 py-3 font-medium">Issued</th>
              <th scope="col" className="px-4 py-3 font-medium">Due</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Amount</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((inv) => (
              <tr key={inv.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-mono text-xs font-medium">{inv.id}</td>
                <td className="px-4 py-3">
                  <p className="font-medium">{inv.client}</p>
                  <p className="text-muted-foreground">{inv.project}</p>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(inv.issued)}</td>
                <td
                  className={cn(
                    "px-4 py-3",
                    inv.status === "Overdue" ? "font-medium text-danger" : "text-muted-foreground",
                  )}
                >
                  {formatDate(inv.due)}
                </td>
                <td className="px-4 py-3">
                  <Badge tone={tone[inv.status]}>{inv.status}</Badge>
                </td>
                <td className="px-4 py-3 text-right font-semibold">{formatMoney(inv.amount)}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    aria-label={`Download ${inv.id} as PDF`}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Download className="size-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr className="border-t-2 border-border bg-muted/40">
                <th scope="row" colSpan={5} className="px-4 py-3 text-left font-semibold">
                  Total · {rows.length} {rows.length === 1 ? "invoice" : "invoices"}
                </th>
                <td className="px-4 py-3 text-right font-bold">{formatMoney(total)}</td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
        {rows.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <FileSearch className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">No invoices found</p>
            <p className="text-sm text-muted-foreground">Try a different search or status.</p>
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {rows.length} invoices shown, totaling {formatMoney(total)}
      </p>
    </Card>
  );
}
