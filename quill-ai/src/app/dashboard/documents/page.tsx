import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { documents } from "@/lib/data";
import { LinkButton } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { DocumentsList } from "./documents-list";

export const metadata: Metadata = { title: "Documents" };

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        title="Documents"
        description="Every draft, review and published piece your team has written with Quill."
        actions={
          <LinkButton href="/dashboard/documents/content-calendar">
            <Plus className="size-4" aria-hidden="true" /> New document
          </LinkButton>
        }
      />
      <DocumentsList documents={documents} />
    </>
  );
}
