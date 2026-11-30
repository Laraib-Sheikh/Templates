import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/primitives";
import { BookingSection, BookingSkeleton } from "../booking-section";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: "Pick a service, a date and a time, then confirm.",
};

/** Each business's public booking page: /book/<slug>. Share this link with clients. */
export default function BusinessBookingPage({ params }: PageProps<"/book/[slug]">) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Book an appointment
          </h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Choose a service and a time that suits you. You’ll get a confirmation by email.
          </p>
        </div>
        <div className="mt-12">
          <Suspense fallback={<BookingSkeleton />}>
            <Section params={params} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

async function Section({ params }: { params: PageProps<"/book/[slug]">["params"] }) {
  const { slug } = await params;
  return <BookingSection slug={slug} />;
}
