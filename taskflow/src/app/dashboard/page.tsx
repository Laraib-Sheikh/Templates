import { ArrowDownRight, ArrowUpRight, CalendarClock, Minus, Plus } from "lucide-react";
import {
  currentUser,
  initials,
  members,
  recentActivity,
  stats,
  throughput,
  upcoming,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { ThroughputChart } from "@/components/dashboard/throughput-chart";

const priorityTone = { High: "danger", Medium: "warning", Low: "neutral" } as const;

export default function DashboardPage() {
  const firstName = currentUser.name.split(" ")[0];
  const workload = [...members].sort((a, b) => b.openTasks - a.openTasks).slice(0, 5);
  const maxLoad = Math.max(...workload.map((m) => m.openTasks));

  return (
    <>
      <PageHeader
        title={`Welcome back, ${firstName}`}
        description="Here’s how your team is moving this week."
        actions={
          <>
            <LinkButton href="/dashboard/board" variant="secondary">
              Open board
            </LinkButton>
            <LinkButton href="/dashboard/projects">
              <Plus className="size-4" aria-hidden="true" /> New project
            </LinkButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const flat = s.change === 0;
          const up = s.change > 0;
          const good = s.invertGood ? !up : up;
          const Arrow = flat ? Minus : up ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={s.label} className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums">{s.value}</p>
              <p
                className={cn(
                  "mt-2 inline-flex flex-wrap items-center gap-1 text-sm font-medium",
                  flat ? "text-muted-foreground" : good ? "text-success" : "text-danger",
                )}
              >
                <Arrow className="size-4" aria-hidden="true" />
                {!flat && `${up ? "+" : ""}${s.change}%`}
                <span className="font-normal text-muted-foreground">{s.period}</span>
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <h2 className="font-semibold">Team throughput</h2>
          <p className="mb-5 text-sm text-muted-foreground">Tasks created vs completed, last 8 weeks</p>
          <ThroughputChart data={throughput} />
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Workload</h2>
          <p className="text-sm text-muted-foreground">Open tasks per teammate</p>
          <ul className="mt-6 space-y-4">
            {workload.map((m) => (
              <li key={m.id} className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
                    m.color,
                  )}
                  aria-hidden="true"
                >
                  {initials(m.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="truncate">{m.name}</span>
                    <span className="font-medium tabular-nums">{m.openTasks}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-muted">
                    <div
                      className={cn("h-2 rounded-full", m.openTasks >= 8 ? "bg-accent" : "bg-brand")}
                      style={{ width: `${(m.openTasks / maxLoad) * 100}%` }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-semibold">Due soon</h2>
          <ul className="mt-4 divide-y divide-border">
            {upcoming.map((u) => (
              <li key={u.task} className="flex items-center gap-3 py-3 text-sm">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <CalendarClock className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{u.task}</p>
                  <p className="truncate text-muted-foreground">{u.project}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-xs font-medium">{u.due}</span>
                  <Badge tone={priorityTone[u.priority]}>{u.priority}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Recent activity</h2>
          <ul className="mt-4 divide-y divide-border">
            {recentActivity.map((a) => (
              <li key={a.who + a.what} className="flex items-center gap-3 py-3 text-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                  {initials(a.who)}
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
