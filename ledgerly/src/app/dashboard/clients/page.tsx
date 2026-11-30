import type { Metadata } from "next";
import { UserPlus } from "lucide-react";
import { clients } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { ClientsTable } from "./clients-table";

export const metadata: Metadata = { title: "Clients" };

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        title="Clients"
        description="Everyone you bill, what they’ve paid and what they still owe."
        actions={
          <Button>
            <UserPlus className="size-4" aria-hidden="true" /> Add client
          </Button>
        }
      />
      <ClientsTable clients={clients} />
    </>
  );
}
