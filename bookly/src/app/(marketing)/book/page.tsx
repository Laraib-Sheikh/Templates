import type { Metadata } from "next";
import { services } from "@/lib/data";
import { Container } from "@/components/ui/primitives";
import { BookingWidget } from "./booking-widget";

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
            Walk through a booking at our demo salon. Nothing is saved, so click around freely.
          </p>
        </div>
        <div className="mt-12">
          <BookingWidget services={services.filter((s) => s.active)} />
        </div>
      </Container>
    </section>
  );
}
