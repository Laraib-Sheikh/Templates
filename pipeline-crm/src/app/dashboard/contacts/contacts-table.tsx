"use client";

import { useMemo, useState } from "react";
import { Search, UserX } from "lucide-react";
import { initials, type Contact, type ContactStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/primitives";

const filters: ("All" | ContactStatus)[] = ["All", "Lead", "Customer", "Inactive"];
const tone = { Lead: "brand", Customer: "success", Inactive: "neutral" } as const;

export function ContactsTable({ contacts }: { contacts: Contact[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof filters)[number]>("All");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return contacts.filter(
      (c) =>
        (status === "All" || c.status === status) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.company.toLowerCase().includes(q)),
    );
  }, [contacts, query, status]);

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
            placeholder="Search name, email or company"
            aria-label="Search contacts"
            className="h-9 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-1 relative overflow-x-auto" role="group" aria-label="Filter by status">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setStatus(f)}
              aria-pressed={status === f}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                status === f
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
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-medium">Contact</th>
              <th scope="col" className="px-4 py-3 font-medium">Company</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 font-medium">Owner</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Last contacted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((c) => (
              <tr key={c.id} className="hover:bg-muted/50">
                <td className="px-4 py-3">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-muted-foreground">{c.email}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium">{c.company}</p>
                  <p className="text-muted-foreground">{c.title}</p>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={tone[c.status]}>{c.status}</Badge>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="flex size-6 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand"
                      aria-hidden="true"
                    >
                      {initials(c.owner)}
                    </span>
                    {c.owner}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground tabular-nums">
                  {new Date(c.lastContacted + "T00:00:00").toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <UserX className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">No contacts found</p>
            <p className="text-sm text-muted-foreground">Try a different search or filter.</p>
          </div>
        )}
      </div>

      <div className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
        Showing {rows.length} of {contacts.length} contacts
      </div>
    </Card>
  );
}
