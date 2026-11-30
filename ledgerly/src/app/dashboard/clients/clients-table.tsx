"use client";

import { useMemo, useState } from "react";
import { Search, UserX } from "lucide-react";
import type { Client } from "@/lib/data";
import { cn, formatDate, formatMoney } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/primitives";

const filters = ["All", "Owes you", "Settled"] as const;

export function ClientsTable({ clients }: { clients: Client[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clients.filter(
      (c) =>
        (filter === "All" ||
          (filter === "Owes you" ? c.outstanding > 0 : c.outstanding === 0)) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.contact.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q)),
    );
  }, [clients, query, filter]);

  const billed = rows.reduce((s, c) => s + c.billed, 0);
  const outstanding = rows.reduce((s, c) => s + c.outstanding, 0);

  return (
    <Card>
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by company or contact"
            aria-label="Search clients"
            className="h-9 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-1 relative overflow-x-auto" role="group" aria-label="Filter by balance">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filter === f
                  ? "bg-brand-soft text-brand"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs tracking-wide text-muted-foreground uppercase">
              <th scope="col" className="px-4 py-3 font-medium">Client</th>
              <th scope="col" className="px-4 py-3 font-medium">Contact</th>
              <th scope="col" className="px-4 py-3 font-medium">Last invoice</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Billed</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Outstanding</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((c) => (
              <tr key={c.id} className="hover:bg-muted/40">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3">
                  <p>{c.contact}</p>
                  <p className="text-muted-foreground">{c.email}</p>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(c.lastInvoice)}</td>
                <td className="px-4 py-3 text-right">{formatMoney(c.billed)}</td>
                <td className="px-4 py-3 text-right">
                  {c.outstanding > 0 ? (
                    <span className="font-semibold text-warning">{formatMoney(c.outstanding)}</span>
                  ) : (
                    <Badge tone="success">Settled</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr className="border-t-2 border-border bg-muted/40 font-semibold">
                <th scope="row" colSpan={3} className="px-4 py-3 text-left">
                  Total · {rows.length} {rows.length === 1 ? "client" : "clients"}
                </th>
                <td className="px-4 py-3 text-right">{formatMoney(billed)}</td>
                <td className="px-4 py-3 text-right">{formatMoney(outstanding)}</td>
              </tr>
            </tfoot>
          )}
        </table>
        {rows.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <UserX className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">No clients found</p>
            <p className="text-sm text-muted-foreground">Try a different search or filter.</p>
          </div>
        )}
      </div>
    </Card>
  );
}
