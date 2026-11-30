import type { Metadata } from "next";
import { addDays, isValidIso, mondayOf, todayIso } from "@/lib/dates";
import { requireBusiness } from "@/lib/server/auth";
import { getAppointments, getClientOptions, getServices, getStaff } from "@/lib/server/queries";
import { WeekCalendar } from "./week-calendar";

export const metadata: Metadata = { title: "Calendar" };

export default async function CalendarPage({ searchParams }: PageProps<"/dashboard/calendar">) {
  const { business } = await requireBusiness();
  const params = await searchParams;
  const today = todayIso();
  const week = typeof params.week === "string" && isValidIso(params.week) ? mondayOf(params.week) : mondayOf(today);

  const [appointments, services, staff, clients] = await Promise.all([
    getAppointments(business.id, week, addDays(week, 7)),
    getServices(business.id),
    getStaff(business.id),
    getClientOptions(business.id),
  ]);

  return (
    <WeekCalendar
      key={week}
      startDate={week}
      today={today}
      openNew={params.new === "1"}
      appointments={appointments}
      services={services}
      staff={staff}
      clients={clients}
      hours={{ open: business.openHour, close: business.closeHour, closedDays: business.closedDays }}
    />
  );
}
