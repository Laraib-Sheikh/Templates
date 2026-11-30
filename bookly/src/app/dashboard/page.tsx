import { ArrowDownRight, ArrowUpRight, CalendarPlus, Link2 } from "lucide-react";
import {
  bookingSources,
  currentUser,
  recentActivity,
  revenueByMonth,
  stats,
  todaysSchedule,
  type ScheduleStatus,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { RevenueChart } from "@/components/dashboard/revenue-chart";

const statusTone: Record<ScheduleStatus, "success" | "brand" | "neutral"> = {
  "Checked in": "success",
  Confirmed: "neutral",
  "Deposit paid": "brand",
  Pending: "neutral",
};

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title={`Good morning, ${currentUser.name.split(" ")[0]}`}
        description={`Here’s how ${currentUser.business} is doing this week.`}
        actions={
          <>
            <Button variant="secondary">
              <Link2 className="size-4" aria-hidden="true" /> Copy booking link
            </Button>
            <LinkButton href="/dashboard/calendar">
              <CalendarPlus className="size-4" aria-hidden="true" /> New booking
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
            <Card key={s.label} className="p-5">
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
                <span className="font-normal text-muted-foreground">vs last period</span>
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <h2 className="font-semibold">Today’s schedule</h2>
          <p className="text-sm text-muted-foreground">Friday, November 27 · 5 appointments</p>
          <ul className="mt-4 space-y-2">
            {todaysSchedule.map((a) => (
              <li
                key={a.time}
                className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-border p-3 text-sm"
              >
                <span className="w-20 shrink-0 font-semibold tabular-nums">{a.time}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{a.client}</span>
                  <span className="block text-muted-foreground">
                    {a.service} · with {a.staff}
                  </span>
                </span>
                <Badge tone={statusTone[a.status]}>{a.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Where bookings come from</h2>
          <p className="text-sm text-muted-foreground">Share of bookings this month</p>
          <ul className="mt-6 space-y-5">
            {bookingSources.map((t) => (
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
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="mb-4">
            <h2 className="font-semibold">Revenue</h2>
            <p className="text-sm text-muted-foreground">Appointments and deposits, 2026</p>
          </div>
          <RevenueChart data={revenueByMonth} />
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Recent activity</h2>
          <ul className="mt-4 divide-y divide-border">
            {recentActivity.map((a) => (
              <li key={a.who + a.what} className="flex items-start gap-3 py-3 text-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                  {a.who
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <p className="min-w-0 flex-1">
                  <span className="font-medium">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{a.when}</span>
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
