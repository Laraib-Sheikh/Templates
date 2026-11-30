"use client";

import { useMemo, useState } from "react";
import { Search, UserX } from "lucide-react";
import { initials, type Member, type Presence } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/primitives";

const filters: ("All" | Presence)[] = ["All", "Online", "Away", "Offline"];
const dot: Record<Presence, string> = {
  Online: "bg-success",
  Away: "bg-warning",
  Offline: "bg-muted-foreground/50",
};

export function TeamTable({ members }: { members: Member[] }) {
  const [query, setQuery] = useState("");
  const [presence, setPresence] = useState<(typeof filters)[number]>("All");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter(
      (m) =>
        (presence === "All" || m.presence === presence) &&
        (!q ||
          m.name.toLowerCase().includes(q) ||
          m.role.toLowerCase().includes(q) ||
          m.location.toLowerCase().includes(q)),
    );
  }, [members, query, presence]);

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
            placeholder="Search by name, role or city"
            aria-label="Search team members"
            className="h-9 w-full rounded-xl border border-border bg-background pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-1 relative overflow-x-auto" role="group" aria-label="Filter by presence">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setPresence(f)}
              aria-pressed={presence === f}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                presence === f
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
            <tr className="border-b border-border text-left text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-medium">Member</th>
              <th scope="col" className="px-4 py-3 font-medium">Role</th>
              <th scope="col" className="px-4 py-3 font-medium">Location</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Open tasks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((m) => (
              <tr key={m.id} className="hover:bg-muted/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
                        m.color,
                      )}
                      aria-hidden="true"
                    >
                      {initials(m.name)}
                    </span>
                    <div>
                      <p className="font-medium">{m.name}</p>
                      <p className="text-muted-foreground">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">{m.role}</td>
                <td className="px-4 py-3">
                  {m.location}
                  <span className="ml-1.5 text-muted-foreground">{m.timezone}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-2">
                    <span className={cn("size-2 rounded-full", dot[m.presence])} aria-hidden="true" />
                    {m.presence}
                  </span>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{m.openTasks}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <UserX className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">No teammates found</p>
            <p className="text-sm text-muted-foreground">Try a different search or filter.</p>
          </div>
        )}
      </div>

      <div className="border-t border-border px-4 py-3 text-sm text-muted-foreground" aria-live="polite">
        Showing {rows.length} of {members.length} members
      </div>
    </Card>
  );
}
