import type { Metadata } from "next";
import { requireBusiness } from "@/lib/server/auth";
import { getClients } from "@/lib/server/queries";
import { ClientsTable } from "./clients-table";

export const metadata: Metadata = { title: "Clients" };

export default async function ClientsPage({ searchParams }: PageProps<"/dashboard/clients">) {
  const { business } = await requireBusiness();
  const { q } = await searchParams;
  return <ClientsTable key={String(q ?? "")} clients={await getClients(business.id)} initialQuery={typeof q === "string" ? q : ""} />;
}
