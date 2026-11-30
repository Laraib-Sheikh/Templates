import { ArrowDownRight, ArrowUpRight, Plus, Share2 } from "lucide-react";
import { courses, currentUser, recentActivity, revenueByMonth, salesChannels, stats } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { CourseCover } from "@/components/course-cover";

export default function DashboardPage() {
  const topCourses = [...courses]
    .filter((c) => c.status === "Published")
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 4);

  return (
    <>
      <PageHeader
        title={`Welcome back, ${currentUser.name.split(" ")[0]}`}
        description={`Sales and learning at ${currentUser.school} this month.`}
        actions={
          <>
            <Button variant="secondary">
              <Share2 className="size-4" aria-hidden="true" /> Share school
            </Button>
            <LinkButton href="/dashboard/courses">
              <Plus className="size-4" aria-hidden="true" /> New course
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
              <p className="mt-2 text-3xl font-semibold tracking-tight">{s.value}</p>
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
            <h2 className="font-semibold">Course revenue</h2>
            <p className="text-sm text-muted-foreground">All courses and bundles, 2026</p>
          </div>
          <RevenueChart data={revenueByMonth} />
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Sales channels</h2>
          <p className="text-sm text-muted-foreground">Where buyers came from this month</p>
          <ul className="mt-6 space-y-5">
            {salesChannels.map((t, i) => (
              <li key={t.source}>
                <div className="flex justify-between text-sm">
                  <span>{t.source}</span>
                  <span className="font-medium tabular-nums">{t.share}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div
                    className={cn("h-2 rounded-full", i === 0 ? "bg-accent" : "bg-brand")}
                    style={{ width: `${t.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <h2 className="font-semibold">Top courses</h2>
          <ul className="mt-4 divide-y divide-border">
            {topCourses.map((c) => (
              <li key={c.id} className="flex items-center gap-4 py-3">
                <CourseCover course={c} compact className="w-20 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {c.students.toLocaleString("en-US")} students · {c.lessons} lessons
                  </p>
                </div>
                <p className="text-sm font-semibold tabular-nums">{formatCurrency(c.revenue)}</p>
              </li>
            ))}
          </ul>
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
