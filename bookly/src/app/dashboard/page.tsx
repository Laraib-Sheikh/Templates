import { ArrowDownRight, ArrowUpRight, CalendarPlus } from "lucide-react";
import { initials, statusLabels, type AppointmentStatus } from "@/lib/data";
import { formatIso, formatMinutes, relativeTime } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { requireBusiness } from "@/lib/server/auth";
import { getOverview } from "@/lib/server/queries";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { CopyBookingLink } from "@/components/dashboard/copy-booking-link";

const statusTone: Record<AppointmentStatus, "success" | "brand" | "neutral" | "danger"> = {
  checked_in: "brand",
  confirmed: "neutral",
  completed: "success",
  no_show: "danger",
  cancelled: "danger",
};

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default async function DashboardPage() {
  const { user, business } = await requireBusiness();
  const o = await getOverview(business.id);

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${user.name.split(" ")[0]}`}
        description={`Here’s how ${business.name} is doing this week.`}
        actions={
          <>
            <CopyBookingLink path={`/book/${business.slug}`} />
            <LinkButton href="/dashboard/calendar?new=1">
              <CalendarPlus className="size-4" aria-hidden="true" /> New booking
            </LinkButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {o.stats.map((s) => {
          const up = s.change >= 0;
          const good = s.change === 0 || (s.invertGood ? !up : up);
          const Arrow = up ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={s.label} className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-3xl font-bold tracking-tight">{s.value}</p>
              <p className={cn("mt-2 inline-flex items-center gap-1 text-sm font-medium", good ? "text-success" : "text-danger")}>
                <Arrow className="size-4" aria-hidden="true" />
                {up ? "+" : ""}
                {s.change}
                {s.points ? " pts" : "%"}
                <span className="font-normal text-muted-foreground">vs last period</span>
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <h2 className="font-semibold">Today’s schedule</h2>
          <p className="text-sm text-muted-foreground">
            {formatIso(o.today, { weekday: "long", month: "long", day: "numeric" })} · {o.todaysSchedule.length}{" "}
            appointment{o.todaysSchedule.length === 1 ? "" : "s"}
          </p>
          {o.todaysSchedule.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Nothing booked today. Share your booking link to fill the calendar.
            </p>
          ) : (
            <ul className="mt-4 max-h-[26rem] space-y-2 overflow-y-auto">
              {o.todaysSchedule.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-border p-3 text-sm">
                  <span className="w-20 shrink-0 font-semibold tabular-nums">{formatMinutes(a.start)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{a.client}</span>
                    <span className="block text-muted-foreground">
                      {a.serviceName}
                      {a.staffName && ` · with ${a.staffName.split(" ")[0]}`}
                    </span>
                  </span>
                  <Badge tone={statusTone[a.status]}>{statusLabels[a.status]}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Where bookings come from</h2>
          <p className="text-sm text-muted-foreground">Share of bookings this month</p>
          {o.bookingSources.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">No bookings this month yet.</p>
          ) : (
            <ul className="mt-6 space-y-5">
              {o.bookingSources.map((t) => (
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
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="mb-4">
            <h2 className="font-semibold">Revenue</h2>
            <p className="text-sm text-muted-foreground">Completed appointments, {o.year}</p>
          </div>
          <RevenueChart data={o.revenueByMonth} year={o.year} />
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Recent activity</h2>
          <ul className="mt-4 divide-y divide-border">
            {o.recentActivity.map((a) => (
              <li key={a.at + a.who} className="flex items-start gap-3 py-3 text-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                  {initials(a.who)}
                </span>
                <p className="min-w-0 flex-1">
                  <span className="font-medium">{a.who}</span> <span className="text-muted-foreground">{a.what}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{relativeTime(a.at)}</span>
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
