"use client";

import { useMemo, useState } from "react";
import { Search, UserX } from "lucide-react";
import type { Member, MemberStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/primitives";

const filters: ("All" | MemberStatus)[] = ["All", "Active", "Invited", "Suspended"];
const tone = { Active: "success", Invited: "brand", Suspended: "neutral" } as const;

export function TeamTable({ members }: { members: Member[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof filters)[number]>("All");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter(
      (c) =>
        (status === "All" || c.status === status) &&
        (!q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)),
    );
  }, [members, query, status]);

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
            placeholder="Search by name or email"
            aria-label="Search team members"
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
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-medium">Member</th>
              <th scope="col" className="px-4 py-3 font-medium">Role</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Words this month</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((c) => (
              <tr key={c.id} className="hover:bg-muted/50">
                <td className="px-4 py-3">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-muted-foreground">{c.email}</p>
                </td>
                <td className="px-4 py-3">{c.role}</td>
                <td className="px-4 py-3">
                  <Badge tone={tone[c.status]}>{c.status}</Badge>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{c.words.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-muted-foreground tabular-nums">
                  {new Date(c.joined + "T00:00:00").toLocaleDateString("en-US", {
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
            <p className="mt-3 font-medium">No team members found</p>
            <p className="text-sm text-muted-foreground">Try a different search or filter.</p>
          </div>
        )}
      </div>

      <div className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
        Showing {rows.length} of {members.length} members
      </div>
    </Card>
  );
}
