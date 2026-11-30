"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import {
  ArrowLeft,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Scissors,
} from "lucide-react";
import { createBooking, getSlots } from "@/app/actions/booking";
import { formatDuration, type Service } from "@/lib/data";
import { formatMinutes } from "@/lib/dates";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, Input, Label } from "@/components/ui/primitives";

/**
 * Client booking flow: service → date → time → confirm.
 * Availability comes from the server (`getSlots`) and the booking is saved with
 * `createBooking`, which re-checks the slot so two clients can't take the same time.
 */
// Used only while the server renders the page; the browser switches to the real date.
const FALLBACK_TODAY = "2026-01-05";
const MONTHS_AHEAD = 2;
const weekdaysSundayFirst = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const steps = ["Service", "Date", "Time", "Confirm"] as const;

type Day = { year: number; month: number; day: number };

function utc(d: Day) {
  return new Date(Date.UTC(d.year, d.month, d.day));
}

function formatDay(d: Day, options: Intl.DateTimeFormatOptions) {
  return utc(d).toLocaleDateString("en-US", { timeZone: "UTC", ...options });
}

function parseDay(iso: string): Day {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month: month - 1, day };
}

function todayIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

const noopSubscribe = () => () => {};

/** The visitor's local date, safe to use during server rendering and hydration. */
function useToday(): Day {
  return parseDay(useSyncExternalStore(noopSubscribe, todayIso, () => FALLBACK_TODAY));
}

function monthAt(today: Day, offset: number) {
  const date = new Date(Date.UTC(today.year, today.month + offset, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() };
}

/** Cells for a Monday-first month grid; `null` pads the first week. */
function monthCells(year: number, month: number): (Day | null)[] {
  const first = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = Sunday
  const lead = (first + 6) % 7;
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: count }, (_, i) => ({ year, month, day: i + 1 })),
  ];
}

function isClosed(d: Day, today: Day, closedDays: number[]) {
  const before = utc(d) < utc(today);
  return before || closedDays.includes(utc(d).getUTCDay());
}

function toIsoDay(d: Day) {
  return `${d.year}-${String(d.month + 1).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
}

const formatTime = (min: number) => formatMinutes(min);

export type PublicBusiness = {
  slug: string;
  name: string;
  address: string;
  closedDays: number[];
};

export function BookingWidget({ business, services }: { business: PublicBusiness; services: Service[] }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<Service | null>(null);
  const [monthOffset, setMonthOffset] = useState(0);
  const [date, setDate] = useState<Day | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState<{ staffName: string } | null>(null);
  const [slots, setSlots] = useState<{ start: number; available: boolean }[] | null>(null);
  const [loadingSlots, startLoadingSlots] = useTransition();
  const [submitting, startSubmitting] = useTransition();

  function loadSlots(svc: Service, d: Day) {
    setSlots(null);
    startLoadingSlots(async () => {
      const res = await getSlots(business.slug, svc.id, toIsoDay(d));
      setSlots(res.slots);
    });
  }

  function reset() {
    setStep(0);
    setService(null);
    setDate(null);
    setTime(null);
    setName("");
    setEmail("");
    setPhone("");
    setErrors({});
    setFormError(null);
    setDone(null);
    setSlots(null);
    setMonthOffset(0);
  }

  function confirm(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    setErrors(next);
    setFormError(null);
    if (Object.keys(next).length || !service || !date || time === null) return;
    startSubmitting(async () => {
      const res = await createBooking(business.slug, {
        serviceId: service.id,
        date: toIsoDay(date),
        start: time,
        name,
        email,
        phone,
      });
      if (res.ok) {
        setDone({ staffName: res.staffName });
        return;
      }
      if (res.fieldErrors) setErrors(res.fieldErrors);
      if (res.error) setFormError(res.error);
      if (res.slotTaken) {
        setTime(null);
        setStep(2);
        loadSlots(service, date);
      }
    });
  }

  const today = useToday();
  const { year, month } = monthAt(today, monthOffset);
  const cells = monthCells(year, month);
  const monthLabel = new Date(Date.UTC(year, month, 1)).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[18rem_1fr]">
      {/* Summary */}
      <Card className="h-fit rounded-3xl p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <Scissors className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold">{business.name}</p>
            {business.address && <p className="text-xs text-muted-foreground">{business.address}</p>}
          </div>
        </div>
        <dl className="mt-6 space-y-4 text-sm">
          <SummaryRow icon={Scissors} label="Service" value={service?.name} />
          <SummaryRow
            icon={Clock}
            label="Duration"
            value={service ? `${formatDuration(service.duration)} · ${formatCurrency(service.price)}` : undefined}
          />
          <SummaryRow
            icon={CalendarDays}
            label="Date"
            value={date ? formatDay(date, { weekday: "long", month: "long", day: "numeric" }) : undefined}
          />
          <SummaryRow icon={CalendarCheck} label="Time" value={time !== null ? formatTime(time) : undefined} />
        </dl>
      </Card>

      <Card className="rounded-3xl p-5 sm:p-8">
        {done && service && date && time !== null ? (
          <div className="flex flex-col items-center py-10 text-center" role="status">
            <span className="flex size-16 items-center justify-center rounded-full bg-success/15 text-success">
              <Check className="size-8" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-bold">You’re booked, {name.split(" ")[0]}!</h2>
            <p className="mt-2 max-w-md text-muted-foreground">
              {service.name} on{" "}
              {formatDay(date, { weekday: "long", month: "long", day: "numeric" })} at{" "}
              {formatTime(time)} with {done.staffName}. A confirmation is on its way to {email}.
            </p>
            <Button className="mt-8" variant="secondary" onClick={reset}>
              Book another appointment
            </Button>
          </div>
        ) : (
          <>
            <ol className="flex gap-2" aria-label="Booking steps">
              {steps.map((label, i) => (
                <li
                  key={label}
                  aria-current={i === step ? "step" : undefined}
                  className="flex flex-1 flex-col gap-2"
                >
                  <span
                    className={cn("h-1.5 rounded-full", i <= step ? "bg-brand" : "bg-muted")}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "text-xs font-medium",
                      i === step ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <span className="sr-only">Step {i + 1}: </span>
                    {label}
                  </span>
                </li>
              ))}
            </ol>

            {step > 0 && (
              <button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setStep(step - 1);
                }}
                className="mt-6 inline-flex items-center gap-1 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> Back
              </button>
            )}

            {step === 0 && (
              <fieldset className="mt-6">
                <legend className="text-xl font-bold">Choose a service</legend>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {services.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={service?.id === s.id}
                      onClick={() => {
                        setService(s);
                        setTime(null);
                        setStep(1);
                      }}
                      className={cn(
                        "rounded-2xl border p-4 text-left transition-colors hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        service?.id === s.id ? "border-brand bg-brand-soft/60" : "border-border",
                      )}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-semibold">{s.name}</span>
                        <span className="font-semibold tabular-nums">{formatCurrency(s.price)}</span>
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">{s.description}</span>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="size-3.5" aria-hidden="true" /> {formatDuration(s.duration)}
                        {s.deposit ? ` · ${formatCurrency(s.deposit)} deposit` : ""}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-xl font-bold">Pick a date</h2>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setMonthOffset((m) => m - 1)}
                      disabled={monthOffset === 0}
                      aria-label="Previous month"
                      className="rounded-full p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:hover:bg-transparent"
                    >
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>
                    <p className="min-w-32 text-center text-sm font-semibold" aria-live="polite">
                      {monthLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMonthOffset((m) => m + 1)}
                      disabled={monthOffset === MONTHS_AHEAD}
                      aria-label="Next month"
                      className="rounded-full p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:hover:bg-transparent"
                    >
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-7 gap-1 text-center sm:gap-2">
                  <div className="contents">
                    {weekdays.map((w) => (
                      <span key={w} aria-hidden="true" className="pb-2 text-xs font-medium text-muted-foreground">
                        {w}
                      </span>
                    ))}
                  </div>
                  <div className="contents">
                    {cells.map((c, i) =>
                      c ? (
                        <span key={i}>
                          <button
                            type="button"
                            disabled={isClosed(c, today, business.closedDays)}
                            aria-pressed={date?.day === c.day && date.month === c.month && date.year === c.year}
                            aria-label={formatDay(c, { weekday: "long", month: "long", day: "numeric" })}
                            onClick={() => {
                              setDate(c);
                              setTime(null);
                              setStep(2);
                              if (service) loadSlots(service, c);
                            }}
                            className={cn(
                              "flex aspect-square w-full items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              "disabled:cursor-not-allowed disabled:text-muted-foreground/40 disabled:line-through",
                              date?.day === c.day && date.month === c.month && date.year === c.year
                                ? "bg-brand text-brand-foreground"
                                : "enabled:hover:bg-brand-soft enabled:hover:text-brand",
                            )}
                          >
                            {c.day}
                          </button>
                        </span>
                      ) : (
                        <span key={i} aria-hidden="true" />
                      ),
                    )}
                  </div>
                </div>
                {business.closedDays.length > 0 && (
                  <p className="mt-4 text-xs text-muted-foreground">
                    Closed on {business.closedDays.map((d) => weekdaysSundayFirst[d]).join(", ")}.
                  </p>
                )}
              </div>
            )}

            {step === 2 && service && date && (
              <fieldset className="mt-6">
                <legend className="text-xl font-bold">
                  Pick a time on {formatDay(date, { weekday: "short", month: "short", day: "numeric" })}
                </legend>
                {formError && (
                  <p className="mt-4 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger" role="alert">
                    {formError}
                  </p>
                )}
                {(loadingSlots || !slots) && (
                  <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Checking availability…
                  </p>
                )}
                {!loadingSlots && slots && !slots.some((s) => s.available) && (
                  <p className="mt-6 rounded-2xl border border-border bg-muted/50 p-4 text-sm text-muted-foreground">
                    No times left on this day. Go back and pick another date.
                  </p>
                )}
                {!loadingSlots && slots && [
                  { label: "Morning", filter: (m: number) => m < 12 * 60 },
                  { label: "Afternoon", filter: (m: number) => m >= 12 * 60 },
                ].map((group) => {
                  const groupSlots = slots.filter((s) => group.filter(s.start));
                  if (groupSlots.length === 0) return null;
                  return (
                    <div key={group.label} className="mt-6">
                      <p className="text-sm font-medium text-muted-foreground">{group.label}</p>
                      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {groupSlots.map(({ start: h, available }) => {
                          const taken = !available;
                          return (
                            <button
                              key={h}
                              type="button"
                              disabled={taken}
                              aria-pressed={time === h}
                              aria-label={`${formatTime(h)}${taken ? ", unavailable" : ""}`}
                              onClick={() => {
                                setTime(h);
                                setStep(3);
                              }}
                              className={cn(
                                "rounded-full border py-2 text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-muted disabled:text-muted-foreground/50 disabled:line-through",
                                time === h
                                  ? "border-brand bg-brand text-brand-foreground"
                                  : "border-border enabled:hover:border-brand enabled:hover:text-brand",
                              )}
                            >
                              {formatTime(h)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </fieldset>
            )}

            {step === 3 && service && date && time !== null && (
              <form className="mt-6" onSubmit={confirm} noValidate>
                <h2 className="text-xl font-bold">Confirm your booking</h2>
                <div className="mt-5 rounded-2xl border border-border bg-muted/50 p-4 text-sm">
                  <p className="font-semibold">{service.name}</p>
                  <p className="mt-1 text-muted-foreground">
                    {formatDay(date, { weekday: "long", month: "long", day: "numeric" })} at{" "}
                    {formatTime(time)} · {formatDuration(service.duration)}
                  </p>
                  <p className="mt-3 flex justify-between border-t border-border pt-3">
                    <span>{service.deposit ? "Deposit due now" : "Pay at your appointment"}</span>
                    <span className="font-semibold tabular-nums">
                      {formatCurrency(service.deposit ?? service.price)}
                    </span>
                  </p>
                </div>
                {formError && (
                  <p className="mt-4 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger" role="alert">
                    {formError}
                  </p>
                )}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="book-name">Full name</Label>
                    <Input
                      id="book-name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "book-name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="book-name-error" className="text-sm text-danger">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="book-email">Email</Label>
                    <Input
                      id="book-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "book-email-error" : undefined}
                    />
                    {errors.email && (
                      <p id="book-email-error" className="text-sm text-danger">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="book-phone">
                      Phone <span className="font-normal text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="book-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={submitting}>
                  {submitting ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <CalendarCheck className="size-4" aria-hidden="true" />
                  )}
                  Confirm booking
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Free cancellation up to 24 hours before your appointment.
                </p>
              </form>
            )}
          </>
        )}
      </Card>
    </div>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value?: string;
}) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
      <div>
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className={cn("font-medium", !value && "text-muted-foreground/60")}>
          {value ?? "Not selected"}
        </dd>
      </div>
    </div>
  );
}
