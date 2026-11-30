import type { Metadata } from "next";
import { CalendarPlus } from "lucide-react";
import { appointments, calendarStartDate, openingHours, services, staff } from "@/lib/data";
import { LinkButton } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { WeekCalendar } from "./week-calendar";

export const metadata: Metadata = { title: "Calendar" };

export default function CalendarPage() {
  return (
    <>
      <PageHeader
        title="Calendar"
        description="Every appointment across your team, week by week."
        actions={
          <LinkButton href="/book">
            <CalendarPlus className="size-4" aria-hidden="true" /> New booking
          </LinkButton>
        }
      />
      <WeekCalendar
        appointments={appointments}
        services={services}
        staff={staff}
        startDate={calendarStartDate}
        hours={openingHours}
      />
    </>
  );
}
