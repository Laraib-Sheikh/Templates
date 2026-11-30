"use client";

import { useState } from "react";
import { Check, ExternalLink, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Copies the business's public booking URL, built from the current origin. */
export function CopyBookingLink({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const url = new URL(path, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your booking link:", url);
    }
  }

  return (
    <div className="flex gap-1">
      <Button variant="secondary" onClick={copy}>
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
        <span role="status">{copied ? "Copied" : "Copy booking link"}</span>
      </Button>
      <a
        href={path}
        target="_blank"
        rel="noreferrer"
        aria-label="Open booking page in a new tab"
        title="Open booking page"
        className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ExternalLink className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}
