import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { docSuggestions, documents } from "@/lib/data";
import { Badge } from "@/components/ui/primitives";
import { statusTone } from "../status";
import { DocumentEditor } from "./document-editor";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return documents.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const doc = documents.find((d) => d.id === id);
  return { title: doc?.title ?? "Document" };
}

export default async function DocumentPage({ params }: Props) {
  const { id } = await params;
  const doc = documents.find((d) => d.id === id);
  if (!doc) notFound();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Link
          href="/dashboard/documents"
          className="inline-flex items-center gap-1 rounded-md text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="size-4" aria-hidden="true" /> All documents
        </Link>
        <span className="text-muted-foreground" aria-hidden="true">
          /
        </span>
        <span className="text-sm text-muted-foreground">{doc.type}</span>
        <Badge tone={statusTone[doc.status]}>{doc.status}</Badge>
      </div>
      <DocumentEditor doc={doc} suggestions={docSuggestions} />
    </>
  );
}
