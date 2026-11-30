"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, User, X } from "lucide-react";
import {
  serviceColors,
  type Appointment,
  type Service,
  type StaffMember,
} from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";

const ROW = 56; // pixels per hour
const TODAY = "2026-11-27"; // demo "today"; use the real date in your app

type Placed = Appointment & { lane: number; lanes: number };

function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function isoDate(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

function formatHour(hour: number) {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}${m ? `:${m.toString().padStart(2, "0")}` : ""} ${suffix}`;
}

/**
 * Demo data only has one week, so other weeks reuse it with a deterministic shuffle.
 * Replace with a fetch for the visible week.
 */
function appointmentsForWeek(all: Appointment[], offset: number): Appointment[] {
  if (offset === 0) return all;
  return all
    .filter((_, i) => (i + Math.abs(offset)) % 4 !== 0)
    .map((a) => ({ ...a, id: `${a.id}-${offset}`, day: (a.day + Math.abs(offset) * 2) % 6 }));
}

/** Give overlapping appointments side-by-side lanes. */
function placeDay(items: Appointment[]): Placed[] {
  const sorted = [...items].sort((a, b) => a.start - b.start);
  const laneEnds: number[] = [];
  const withLane = sorted.map((a) => {
    const free = laneEnds.findIndex((end) => end <= a.start);
    const lane = free === -1 ? laneEnds.length : free;
    laneEnds[lane] = a.start + a.duration;
    return { ...a, lane };
  });
  return withLane.map((a) => {
    const overlapping = withLane.filter(
      (b) => b.start < a.start + a.duration && a.start < b.start + b.duration,
    );
    return { ...a, lanes: Math.max(...overlapping.map((b) => b.lane)) + 1 };
  });
}

export function WeekCalendar({
  appointments,
  services,
  staff,
  startDate,
  hours,
}: {
  appointments: Appointment[];
  services: Service[];
  staff: StaffMember[];
  startDate: string;
  hours: { start: number; end: number };
}) {
  const [offset, setOffset] = useState(0);
  const [staffFilter, setStaffFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const monday = parseDate(startDate) + offset * 7 * 86_400_000;
  const days = Array.from({ length: 7 }, (_, i) => monday + i * 86_400_000);
  const fmt = (ms: number, o: Intl.DateTimeFormatOptions) =>
    new Date(ms).toLocaleDateString("en-US", { timeZone: "UTC", ...o });
  const weekLabel = `${fmt(days[0], { month: "short", day: "numeric" })} – ${fmt(days[6], {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;

  const serviceById = new Map(services.map((s) => [s.id, s]));
  const staffById = new Map(staff.map((s) => [s.id, s]));
  const week = appointmentsForWeek(appointments, offset).filter(
    (a) => staffFilter === "all" || a.staffId === staffFilter,
  );
  const hourMarks = Array.from({ length: hours.end - hours.start }, (_, i) => hours.start + i);
  const selected = week.find((a) => a.id === selectedId);
  const selectedService = selected ? serviceById.get(selected.serviceId) : undefined;

  function goTo(next: number) {
    setOffset(next);
    setSelectedId(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => goTo(0)} disabled={offset === 0}>
            This week
          </Button>
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => goTo(offset - 1)}
              aria-label="Previous week"
              className="rounded-full p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(offset + 1)}
              aria-label="Next week"
              className="rounded-full p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
          <h2 className="font-semibold" aria-live="polite">
            {weekLabel}
          </h2>
        </div>

        <div className="flex gap-1 relative overflow-x-auto" role="group" aria-label="Filter by staff">
          {[{ id: "all", name: "Everyone" }, ...staff].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setStaffFilter(s.id);
                setSelectedId(null);
              }}
              aria-pressed={staffFilter === s.id}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                staffFilter === s.id
                  ? "bg-brand-soft text-brand"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {s.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="relative overflow-x-auto">
          <div className="min-w-[760px]">
            {/* Day headers */}
            <div className="grid grid-cols-[4rem_repeat(7,minmax(0,1fr))] border-b border-border">
              <div />
              {days.map((d) => {
                const isToday = isoDate(d) === TODAY;
                return (
                  <div key={d} className="border-l border-border px-2 py-3 text-center">
                    <p className="text-xs text-muted-foreground">{fmt(d, { weekday: "short" })}</p>
                    <p
                      className={cn(
                        "mx-auto mt-1 flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                        isToday && "bg-brand text-brand-foreground",
                      )}
                      aria-current={isToday ? "date" : undefined}
                    >
                      {fmt(d, { day: "numeric" })}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Time grid */}
            <div
              className="relative grid grid-cols-[4rem_repeat(7,minmax(0,1fr))]"
              style={{ height: hourMarks.length * ROW }}
            >
              <div className="relative">
                {hourMarks.map((h, i) => (
                  <span
                    key={h}
                    className="absolute right-2 -translate-y-1/2 text-[11px] text-muted-foreground"
                    style={{ top: i * ROW }}
                  >
                    {i === 0 ? "" : formatHour(h)}
                  </span>
                ))}
              </div>

              {days.map((d, dayIndex) => {
                const placed = placeDay(week.filter((a) => a.day === dayIndex));
                const closed = dayIndex === 6;
                return (
                  <div
                    key={d}
                    className={cn(
                      "relative border-l border-border",
                      closed && "bg-muted/60",
                      isoDate(d) === TODAY && "bg-brand-soft/30",
                    )}
                  >
                    {hourMarks.map((h, i) => (
                      <div
                        key={h}
                        className="absolute inset-x-0 border-t border-border/70"
                        style={{ top: i * ROW }}
                        aria-hidden="true"
                      />
                    ))}
                    {closed && (
                      <p className="absolute inset-x-0 top-4 text-center text-xs text-muted-foreground">
                        Closed
                      </p>
                    )}
                    {placed.map((a) => {
                      const svc = serviceById.get(a.serviceId);
                      const person = staffById.get(a.staffId);
                      const label = `${a.client}, ${svc?.name ?? "Appointment"}, ${fmt(d, {
                        weekday: "long",
                      })} ${formatHour(a.start)} to ${formatHour(a.start + a.duration)}${
                        person ? ` with ${person.name}` : ""
                      }`;
                      return (
                        <button
                          key={a.id}
                          type="button"
                          aria-label={label}
                          aria-pressed={selectedId === a.id}
                          onClick={() => setSelectedId(selectedId === a.id ? null : a.id)}
                          className={cn(
                            "absolute overflow-hidden rounded-lg border px-2 py-1 text-left text-xs transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            serviceColors[svc?.color ?? "coral"],
                            selectedId === a.id && "ring-2 ring-ring",
                          )}
                          style={{
                            top: (a.start - hours.start) * ROW + 2,
                            height: a.duration * ROW - 4,
                            left: `calc(${(a.lane / a.lanes) * 100}% + 3px)`,
                            width: `calc(${100 / a.lanes}% - 6px)`,
                          }}
                        >
                          <span className="block truncate font-semibold">{a.client}</span>
                          {a.duration >= 1 && (
                            <span className="block truncate opacity-80">{svc?.name}</span>
                          )}
                          {a.duration >= 1.5 && (
                            <span className="block truncate opacity-70">
                              {formatHour(a.start)} – {formatHour(a.start + a.duration)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Card>

      {selected && selectedService ? (
        <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{selected.client}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {selectedService.name} · {formatCurrency(selectedService.price)}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
                {fmt(days[selected.day], { weekday: "long", month: "short", day: "numeric" })},{" "}
                {formatHour(selected.start)} – {formatHour(selected.start + selected.duration)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="size-4 text-muted-foreground" aria-hidden="true" />
                {staffById.get(selected.staffId)?.name}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">
              Reschedule
            </Button>
            <Button size="sm">Check in</Button>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close details"
              className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </Card>
      ) : (
        <p className="text-sm text-muted-foreground">
          {week.length} appointments this week. Select one to see details.
        </p>
      )}
    </div>
  );
}
