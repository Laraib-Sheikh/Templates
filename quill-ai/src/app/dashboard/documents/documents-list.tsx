"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileSearch, FileText, Search } from "lucide-react";
import type { Doc, DocType } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/primitives";
import { statusTone } from "./status";

const types: ("All" | DocType)[] = ["All", "Blog post", "Email", "Ad set", "Social", "Landing page"];

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function DocumentsList({ documents }: { documents: Doc[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<(typeof types)[number]>("All");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return documents.filter(
      (d) =>
        (type === "All" || d.type === type) &&
        (!q || d.title.toLowerCase().includes(q) || d.excerpt.toLowerCase().includes(q)),
    );
  }, [documents, query, type]);

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles and content"
            aria-label="Search documents"
            className="h-10 w-full rounded-lg border border-border bg-card pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-1 relative overflow-x-auto pb-1" role="group" aria-label="Filter by format">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                type === t
                  ? "bg-brand text-brand-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {rows.length} documents shown
      </p>

      {rows.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {rows.map((d) => (
            <li key={d.id}>
              <Link
                href={`/dashboard/documents/${d.id}`}
                className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Card className="flex h-full flex-col p-5 transition-shadow group-hover:shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <FileText className="size-3.5" aria-hidden="true" /> {d.type}
                    </span>
                    <Badge tone={statusTone[d.status]}>{d.status}</Badge>
                  </div>
                  <h2 className="mt-3 font-serif text-xl leading-snug group-hover:text-brand">
                    {d.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">{d.excerpt}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
                    <span>{d.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{d.words.toLocaleString()} words</span>
                    {d.seo !== null && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-brand">SEO {d.seo}</span>
                      </>
                    )}
                    <span className="ml-auto">Edited {formatDate(d.updated)}</span>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Card className="flex flex-col items-center py-16 text-center">
          <FileSearch className="size-10 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 font-medium">No documents found</p>
          <p className="text-sm text-muted-foreground">Try a different search or format.</p>
        </Card>
      )}
    </>
  );
}
