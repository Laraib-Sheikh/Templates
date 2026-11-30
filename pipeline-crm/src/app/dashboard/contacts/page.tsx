import type { Metadata } from "next";
import { Upload, UserPlus } from "lucide-react";
import { contacts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { ContactsTable } from "./contacts-table";

export const metadata: Metadata = { title: "Contacts" };

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        title="Contacts"
        description="Everyone your team sells to, with owner and last touchpoint."
        actions={
          <>
            <Button variant="secondary">
              <Upload className="size-4" aria-hidden="true" /> Import
            </Button>
            <Button>
              <UserPlus className="size-4" aria-hidden="true" /> Add contact
            </Button>
          </>
        }
      />
      <ContactsTable contacts={contacts} />
    </>
  );
}
