import { notFound } from "next/navigation";
import { getBusinessBySlug, getServices } from "@/lib/server/queries";
import { BookingWidget } from "./booking-widget";

/** Loads a business and its bookable services. Render inside <Suspense>. */
export async function BookingSection({ slug }: { slug: string | null }) {
  const business = slug ? await getBusinessBySlug(slug) : null;
  if (!business) notFound();
  const services = await getServices(business.id, { activeOnly: true });
  return (
    <BookingWidget
      business={{
        slug: business.slug,
        name: business.name,
        address: business.address,
        closedDays: business.closedDays,
      }}
      services={services}
    />
  );
}

export function BookingSkeleton() {
  return (
    <div className="mx-auto grid max-w-5xl animate-pulse gap-6 lg:grid-cols-[18rem_1fr]" aria-busy="true">
      <div className="h-72 rounded-3xl border border-border bg-card" />
      <div className="h-[28rem] rounded-3xl border border-border bg-card" />
    </div>
  );
}
