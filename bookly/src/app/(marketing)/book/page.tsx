import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/primitives";
import { BookingSection, BookingSkeleton } from "./booking-section";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: "Try the client booking flow: pick a service, a date and a time, then confirm.",
};

export default function BookPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-brand uppercase">Live demo</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            This is what your clients see
          </h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Walk through a real booking at our demo salon. It lands in the demo account’s calendar.
          </p>
        </div>
        <div className="mt-12">
          <Suspense fallback={<BookingSkeleton />}>
            <DemoBooking />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

async function DemoBooking() {
  await connection(); // read the database at request time, not at build time
  return <BookingSection slug={siteConfig.demoAccount?.slug ?? null} />;
}
