import type { Metadata } from "next";
import { deals, stages } from "@/lib/data";
import { PageHeader } from "@/components/dashboard/page-header";
import { DealBoard } from "./deal-board";

export const metadata: Metadata = { title: "Deals" };

export default function DealsPage() {
  return (
    <>
      <PageHeader
        title="Deals"
        description="Drag deals between stages, or use the arrow buttons on each card."
      />
      <DealBoard initialDeals={deals} stages={stages} />
    </>
  );
}
