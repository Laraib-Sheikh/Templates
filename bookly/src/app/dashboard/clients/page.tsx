import type { Metadata } from "next";
import { clients } from "@/lib/data";
import { PageHeader } from "@/components/dashboard/page-header";
import { ClientsTable } from "./clients-table";

export const metadata: Metadata = { title: "Clients" };

export default function ClientsPage() {
  return (
    <>
      <PageHeader title="Clients" description="Everyone who has booked with you, their visits and spend." />
      <ClientsTable clients={clients} />
    </>
  );
}
