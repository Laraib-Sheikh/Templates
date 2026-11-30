import type { Metadata } from "next";
import { requireBusiness } from "@/lib/server/auth";
import { getServices } from "@/lib/server/queries";
import { ServicesManager } from "./services-manager";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesPage() {
  const { business } = await requireBusiness();
  return <ServicesManager services={await getServices(business.id)} />;
}
