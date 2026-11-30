"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CalendarPlus, ChevronLeft, ChevronRight, Clock, Mail, User, X } from "lucide-react";
import { createAppointment, rescheduleAppointment, setAppointmentStatus } from "@/app/actions/appointments";
import type { ActionResult } from "@/app/actions/shared";
import {
  bookingSourceOptions,
  serviceColors,
  statusLabels,
  type Appointment,
  type AppointmentStatus,
  type BusinessHours,
  type Service,
  type StaffMember,
} from "@/lib/data";
import { addDays, formatIso, formatMinutes, minutesToInput, weekdayOf } from "@/lib/dates";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Badge, Card, FormField, FormMessage, Input, Select } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";

const ROW = 56; // pixels per hour

type Placed = Appointment & { lane: number; lanes: number };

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
    const overlapping = withLane.filter((b) => b.start < a.start + a.duration && a.start < b.start + b.duration);
    return { ...a, lanes: Math.max(...overlapping.map((b) => b.lane)) + 1 };
  });
}

const statusTone: Record<AppointmentStatus, "success" | "brand" | "neutral" | "danger"> = {
  confirmed: "neutral",
  checked_in: "brand",
  completed: "success",
  no_show: "danger",
  cancelled: "danger",
};

type ClientOption = { id: string; name: string; email: string };

export function WeekCalendar({
  appointments,
  services,
  staff,
  clients,
  startDate,
  today,
  hours,
  openNew,
}: {
  appointments: Appointment[];
  services: Service[];
  staff: StaffMember[];
  clients: ClientOption[];
  startDate: string;
  today: string;
  hours: BusinessHours;
  openNew: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [staffFilter, setStaffFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [creating, setCreating] = useState<{ date: string; time: number } | null>(
    openNew ? { date: today, time: hours.open * 60 } : null,
  );
  const [rescheduling, setRescheduling] = useState(false);
  const [navigating, startNav] = useTransition();
  const [updating, startUpdate] = useTransition();

  const days = Array.from({ length: 7 }, (_, i) => addDays(startDate, i));
  const weekLabel = `${formatIso(days[0], { month: "short", day: "numeric" })} – ${formatIso(days[6], {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;
  const isThisWeek = today >= days[0] && today <= days[6];

  const serviceById = new Map(services.map((s) => [s.id, s]));
  const staffById = new Map(staff.map((s) => [s.id, s]));
  const visible = appointments.filter(
    (a) => a.status !== "cancelled" && (staffFilter === "all" || a.staffId === staffFilter),
  );
  const hourMarks = Array.from({ length: hours.close - hours.open }, (_, i) => hours.open + i);
  const selected = appointments.find((a) => a.id === selectedId);

  function goTo(week: string | null) {
    setSelectedId(null);
    startNav(() => router.push(week ? `${pathname}?week=${week}` : pathname));
  }

  function setStatus(status: AppointmentStatus) {
    if (!selected) return;
    if (status === "cancelled" && !confirm(`Cancel ${selected.client}’s ${selected.serviceName}?`)) return;
    startUpdate(async () => {
      await setAppointmentStatus(selected.id, status);
      if (status === "cancelled") setSelectedId(null);
    });
  }

  return (
    <>
      <PageHeader
        title="Calendar"
        description="Every appointment across your team, week by week."
        actions={
          <Button onClick={() => setCreating({ date: today < days[0] || today > days[6] ? days[0] : today, time: hours.open * 60 })}>
            <CalendarPlus className="size-4" aria-hidden="true" /> New booking
          </Button>
        }
      />
      <div className={cn("space-y-4", navigating && "opacity-60")}>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => goTo(null)} disabled={isThisWeek}>
              This week
            </Button>
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => goTo(addDays(startDate, -7))}
                aria-label="Previous week"
                className="rounded-full p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(addDays(startDate, 7))}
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

          <div className="relative flex gap-1 overflow-x-auto" role="group" aria-label="Filter by staff">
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
                  staffFilter === s.id ? "bg-brand-soft text-brand" : "text-muted-foreground hover:bg-muted hover:text-foreground",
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
                  const isToday = d === today;
                  return (
                    <div key={d} className="border-l border-border px-2 py-3 text-center">
                      <p className="text-xs text-muted-foreground">{formatIso(d, { weekday: "short" })}</p>
                      <p
                        className={cn(
                          "mx-auto mt-1 flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                          isToday && "bg-brand text-brand-foreground",
                        )}
                        aria-current={isToday ? "date" : undefined}
                      >
                        {formatIso(d, { day: "numeric" })}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Time grid */}
              <div className="relative grid grid-cols-[4rem_repeat(7,minmax(0,1fr))]" style={{ height: hourMarks.length * ROW }}>
                <div className="relative">
                  {hourMarks.map((h, i) => (
                    <span
                      key={h}
                      className="absolute right-2 -translate-y-1/2 text-[11px] text-muted-foreground"
                      style={{ top: i * ROW }}
                    >
                      {i === 0 ? "" : formatMinutes(h * 60, { compact: true })}
                    </span>
                  ))}
                </div>

                {days.map((d) => {
                  const placed = placeDay(visible.filter((a) => a.date === d));
                  const closed = hours.closedDays.includes(weekdayOf(d));
                  return (
                    <div
                      key={d}
                      className={cn("relative border-l border-border", closed && "bg-muted/60", d === today && "bg-brand-soft/30")}
                    >
                      {hourMarks.map((h, i) => (
                        <button
                          key={h}
                          type="button"
                          tabIndex={-1}
                          aria-hidden="true"
                          disabled={closed}
                          onClick={() => setCreating({ date: d, time: h * 60 })}
                          className="absolute inset-x-0 border-t border-border/70 enabled:hover:bg-muted/50"
                          style={{ top: i * ROW, height: ROW }}
                        />
                      ))}
                      {closed && <p className="absolute inset-x-0 top-4 text-center text-xs text-muted-foreground">Closed</p>}
                      {placed.map((a) => {
                        const svc = a.serviceId ? serviceById.get(a.serviceId) : undefined;
                        const person = a.staffId ? staffById.get(a.staffId) : undefined;
                        const label = `${a.client}, ${a.serviceName}, ${formatIso(d, { weekday: "long" })} ${formatMinutes(a.start)} to ${formatMinutes(a.start + a.duration)}${person ? ` with ${person.name}` : ""}, ${statusLabels[a.status]}`;
                        const top = ((a.start - hours.open * 60) / 60) * ROW + 2;
                        return (
                          <button
                            key={a.id}
                            type="button"
                            aria-label={label}
                            aria-pressed={selectedId === a.id}
                            onClick={() => {
                              setRescheduling(false);
                              setSelectedId(selectedId === a.id ? null : a.id);
                            }}
                            className={cn(
                              "absolute overflow-hidden rounded-lg border px-2 py-1 text-left text-xs transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              serviceColors[svc?.color ?? "coral"],
                              selectedId === a.id && "ring-2 ring-ring",
                              (a.status === "completed" || a.status === "no_show") && "opacity-60",
                              a.status === "no_show" && "line-through",
                            )}
                            style={{
                              top: Math.max(top, 2),
                              height: Math.max((a.duration / 60) * ROW - 4, 20),
                              left: `calc(${(a.lane / a.lanes) * 100}% + 3px)`,
                              width: `calc(${100 / a.lanes}% - 6px)`,
                            }}
                          >
                            <span className="block truncate font-semibold">{a.client}</span>
                            {a.duration >= 60 && <span className="block truncate opacity-80">{a.serviceName}</span>}
                            {a.duration >= 90 && (
                              <span className="block truncate opacity-70">
                                {formatMinutes(a.start)} – {formatMinutes(a.start + a.duration)}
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

        {selected ? (
          <Card className={cn("p-5", updating && "opacity-70")}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{selected.client}</p>
                  <Badge tone={statusTone[selected.status]}>{statusLabels[selected.status]}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selected.serviceName} · {formatCurrency(selected.price)}
                  {selected.deposit ? ` · ${formatCurrency(selected.deposit)} deposit` : ""} · via {selected.source}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
                    {formatIso(selected.date, { weekday: "long", month: "short", day: "numeric" })},{" "}
                    {formatMinutes(selected.start)} – {formatMinutes(selected.start + selected.duration)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User className="size-4 text-muted-foreground" aria-hidden="true" />
                    {(selected.staffId && staffById.get(selected.staffId)?.name) || "Unassigned"}
                  </span>
                  <a href={`mailto:${selected.clientEmail}`} className="inline-flex items-center gap-1.5 hover:text-brand">
                    <Mail className="size-4 text-muted-foreground" aria-hidden="true" />
                    {selected.clientEmail}
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => setRescheduling((r) => !r)}>
                  Reschedule
                </Button>
                {selected.status === "confirmed" && (
                  <Button size="sm" onClick={() => setStatus("checked_in")} disabled={updating}>
                    Check in
                  </Button>
                )}
                {(selected.status === "confirmed" || selected.status === "checked_in") && (
                  <>
                    <Button size="sm" variant={selected.status === "checked_in" ? "primary" : "secondary"} onClick={() => setStatus("completed")} disabled={updating}>
                      Complete
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setStatus("no_show")} disabled={updating}>
                      No-show
                    </Button>
                    <Button size="sm" variant="ghost" className="text-danger" onClick={() => setStatus("cancelled")} disabled={updating}>
                      Cancel
                    </Button>
                  </>
                )}
                {(selected.status === "completed" || selected.status === "no_show") && (
                  <Button size="sm" variant="ghost" onClick={() => setStatus("confirmed")} disabled={updating}>
                    Undo
                  </Button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close details"
                  className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            {rescheduling && (
              <RescheduleForm key={selected.id} appointment={selected} staff={staff} hours={hours} onDone={() => setRescheduling(false)} />
            )}
          </Card>
        ) : (
          <p className="text-sm text-muted-foreground">
            {visible.length} appointment{visible.length === 1 ? "" : "s"} this week. Select one to see details, or click an
            empty slot to book.
          </p>
        )}
      </div>

      <Dialog open={creating !== null} onClose={() => setCreating(null)} title="New booking" className="max-w-xl">
        {creating && (
          <NewBookingForm
            initial={creating}
            services={services.filter((s) => s.active)}
            staff={staff}
            clients={clients}
            hours={hours}
            onDone={() => setCreating(null)}
          />
        )}
      </Dialog>
    </>
  );
}

function timeOptions(hours: BusinessHours) {
  const out: number[] = [];
  for (let t = hours.open * 60; t < hours.close * 60; t += 15) out.push(t);
  return out;
}

function useCloseOnSuccess(state: ActionResult | null, onDone: () => void) {
  useEffect(() => {
    if (state?.ok) onDone();
  }, [state, onDone]);
}

function NewBookingForm({
  initial,
  services,
  staff,
  clients,
  hours,
  onDone,
}: {
  initial: { date: string; time: number };
  services: Service[];
  staff: StaffMember[];
  clients: ClientOption[];
  hours: BusinessHours;
  onDone: () => void;
}) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(createAppointment, null);
  const [clientId, setClientId] = useState(clients[0]?.id ?? "new");
  const errors = state && !state.ok ? state.fieldErrors ?? {} : {};
  useCloseOnSuccess(state, onDone);

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2" noValidate>
      <FormField label="Client" htmlFor="nb-client" error={errors.clientId} className="sm:col-span-2">
        <Select id="nb-client" name="clientId" value={clientId} onChange={(e) => setClientId(e.target.value)}>
          <option value="new">+ New client</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.email})
            </option>
          ))}
        </Select>
      </FormField>
      {clientId === "new" && (
        <>
          <FormField label="Client name" htmlFor="nb-name" error={errors.clientName}>
            <Input id="nb-name" name="clientName" aria-invalid={!!errors.clientName} />
          </FormField>
          <FormField label="Client email" htmlFor="nb-email" error={errors.clientEmail}>
            <Input id="nb-email" name="clientEmail" type="email" aria-invalid={!!errors.clientEmail} />
          </FormField>
          <FormField label="Phone (optional)" htmlFor="nb-phone" className="sm:col-span-2">
            <Input id="nb-phone" name="clientPhone" type="tel" />
          </FormField>
        </>
      )}
      <FormField label="Service" htmlFor="nb-service" error={errors.serviceId} className="sm:col-span-2">
        <Select id="nb-service" name="serviceId" defaultValue={services[0]?.id}>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} · {s.duration} min · {formatCurrency(s.price)}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="Date" htmlFor="nb-date" error={errors.date}>
        <Input id="nb-date" name="date" type="date" defaultValue={initial.date} required />
      </FormField>
      <FormField label="Time" htmlFor="nb-time" error={errors.time}>
        <Select id="nb-time" name="time" defaultValue={minutesToInput(initial.time)} aria-invalid={!!errors.time}>
          {timeOptions(hours).map((t) => (
            <option key={t} value={minutesToInput(t)}>
              {formatMinutes(t)}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="With" htmlFor="nb-staff" error={errors.staffId}>
        <Select id="nb-staff" name="staffId" defaultValue="">
          <option value="">First available</option>
          {staff.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="Source" htmlFor="nb-source">
        <Select id="nb-source" name="source" defaultValue="Phone & walk-in">
          {bookingSourceOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
      </FormField>
      <div className="sm:col-span-2">
        <FormMessage state={state} />
      </div>
      <div className="flex justify-end gap-2 sm:col-span-2">
        <Button type="button" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending || services.length === 0}>
          Add booking
        </Button>
      </div>
    </form>
  );
}

function RescheduleForm({
  appointment,
  staff,
  hours,
  onDone,
}: {
  appointment: Appointment;
  staff: StaffMember[];
  hours: BusinessHours;
  onDone: () => void;
}) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(rescheduleAppointment, null);
  useCloseOnSuccess(state, onDone);

  return (
    <form action={action} className="mt-5 grid gap-3 border-t border-border pt-5 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
      <input type="hidden" name="id" value={appointment.id} />
      <FormField label="New date" htmlFor="rs-date">
        <Input id="rs-date" name="date" type="date" defaultValue={appointment.date} />
      </FormField>
      <FormField label="New time" htmlFor="rs-time">
        <Select id="rs-time" name="time" defaultValue={minutesToInput(appointment.start)}>
          {timeOptions(hours).map((t) => (
            <option key={t} value={minutesToInput(t)}>
              {formatMinutes(t)}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="With" htmlFor="rs-staff">
        <Select id="rs-staff" name="staffId" defaultValue={appointment.staffId ?? ""}>
          <option value="">First available</option>
          {staff.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </Select>
      </FormField>
      <Button type="submit" disabled={pending}>
        Move
      </Button>
      <div className="sm:col-span-4">
        <FormMessage state={state} />
      </div>
    </form>
  );
}
