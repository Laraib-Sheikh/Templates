import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CalendarClock, Download, Plus } from "lucide-react";
import {
  initials,
  leadSources,
  recentActivity,
  revenueByMonth,
  stats,
  team,
  upcomingTasks,
} from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { RevenueChart } from "@/components/dashboard/revenue-chart";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Sales overview"
        description="Pipeline health, closed revenue and what needs your attention today."
        actions={
          <>
            <Button variant="secondary">
              <Download className="size-4" aria-hidden="true" /> Export
            </Button>
            <LinkButton href="/dashboard/deals">
              <Plus className="size-4" aria-hidden="true" /> New deal
            </LinkButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const up = s.change >= 0;
          const good = s.invertGood ? !up : up;
          const Arrow = up ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={s.label} className="border-t-4 border-t-brand p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-3xl font-bold tracking-tight">{s.value}</p>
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
            <h2 className="font-semibold">Closed-won revenue</h2>
            <p className="text-sm text-muted-foreground">Monthly, 2026</p>
          </div>
          <RevenueChart data={revenueByMonth} label="Closed-won revenue" />
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Quota attainment</h2>
          <p className="text-sm text-muted-foreground">Won this month vs. target</p>
          <ul className="mt-6 space-y-5">
            {team.map((r) => {
              const pct = Math.round((r.won / r.quota) * 100);
              return (
                <li key={r.name}>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="flex size-6 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand">
                      {initials(r.name)}
                    </span>
                    <span className="flex-1">{r.name}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {formatCurrency(r.won)} · {pct}%
                    </span>
                  </div>
                  <div
                    className="mt-2 h-2 rounded-full bg-muted"
                    role="progressbar"
                    aria-label={`${r.name} quota attainment`}
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={cn("h-2 rounded-full", pct >= 75 ? "bg-success" : "bg-brand")}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5">
          <h2 className="font-semibold">Today’s follow-ups</h2>
          <ul className="mt-4 space-y-3">
            {upcomingTasks.map((t) => (
              <li key={t.title} className="flex gap-3 rounded-lg border border-border p-3 text-sm">
                <CalendarClock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-medium">{t.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.due} · {t.owner}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Lead sources</h2>
          <p className="text-sm text-muted-foreground">Share of new deals this quarter</p>
          <ul className="mt-6 space-y-5">
            {leadSources.map((t) => (
              <li key={t.source}>
                <div className="flex justify-between text-sm">
                  <span>{t.source}</span>
                  <span className="font-medium tabular-nums">{t.share}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-brand" style={{ width: `${t.share}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent activity</h2>
            <Link href="/dashboard/deals" className="text-sm font-medium text-brand hover:underline">
              Deal board
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {recentActivity.map((a) => (
              <li key={a.who + a.what} className="flex items-start gap-3 py-3 text-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                  {initials(a.who)}
                </span>
                <p className="min-w-0 flex-1">
                  <span className="font-medium">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>
                  <span className="block text-xs text-muted-foreground">{a.when}</span>
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
