import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, FileText, Plus, Sparkles } from "lucide-react";
import { contentMix, documents, recentActivity, stats, wordsByMonth } from "@/lib/data";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { statusTone } from "./documents/status";

const quickStarts = ["Blog post", "Email sequence", "Ad variations", "Product description"];

export default function DashboardPage() {
  const recentDocs = documents.slice(0, 4);
  return (
    <>
      <PageHeader
        title="Good morning, Ava"
        description="Your team drafted 68,420 words this month. Here’s where they went."
        actions={
          <LinkButton href="/dashboard/documents/content-calendar">
            <Plus className="size-4" aria-hidden="true" /> New document
          </LinkButton>
        }
      />

      <Card className="mb-4 flex flex-col gap-4 bg-brand-soft p-5 sm:flex-row sm:items-center">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
          <Sparkles className="size-5" aria-hidden="true" />
        </div>
        <div className="flex-1">
          <h2 className="font-semibold">Start from a template</h2>
          <p className="text-sm text-muted-foreground">
            Pick a format and Quill drafts the first version in your brand voice.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickStarts.map((q) => (
            <Link
              key={q}
              href="/dashboard/documents"
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {q}
            </Link>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const up = s.change >= 0;
          const good = s.invertGood ? !up : up;
          const Arrow = up ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={s.label} className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 font-serif text-4xl tracking-tight">{s.value}</p>
              <p
                className={cn(
                  "mt-2 inline-flex items-center gap-1 text-sm font-medium",
                  good ? "text-success" : "text-danger",
                )}
              >
                <Arrow className="size-4" aria-hidden="true" />
                {up ? "+" : ""}
                {s.change}%
                <span className="font-normal text-muted-foreground">vs last month</span>
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="mb-4">
            <h2 className="font-semibold">Words generated</h2>
            <p className="text-sm text-muted-foreground">Across all team members, 2026</p>
          </div>
          <RevenueChart data={wordsByMonth} label="Words generated" unit="number" />
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Content mix</h2>
          <p className="text-sm text-muted-foreground">Share of words by format</p>
          <ul className="mt-6 space-y-5">
            {contentMix.map((t) => (
              <li key={t.type}>
                <div className="flex justify-between text-sm">
                  <span>{t.type}</span>
                  <span className="font-medium tabular-nums">{t.share}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-brand" style={{ width: `${t.share}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2 [&>*]:min-w-0">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent documents</h2>
            <Link href="/dashboard/documents" className="text-sm font-medium text-brand hover:underline">
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {recentDocs.map((d) => (
              <li key={d.id}>
                <Link
                  href={`/dashboard/documents/${d.id}`}
                  className="flex items-center gap-3 rounded-lg py-3 text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{d.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {d.type} · {d.words.toLocaleString()} words
                    </span>
                  </span>
                  <Badge tone={statusTone[d.status]}>{d.status}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Team activity</h2>
          <ul className="mt-4 divide-y divide-border">
            {recentActivity.map((a) => (
              <li key={a.who + a.what} className="flex items-center gap-3 py-3 text-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                  {a.who
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <p className="min-w-0 flex-1">
                  <span className="font-medium">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>
                </p>
                <span className="shrink-0 text-xs text-muted-foreground">{a.when}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
