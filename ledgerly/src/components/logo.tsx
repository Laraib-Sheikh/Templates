import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** A ledger page with ruled lines and a warm "balanced" tick in the corner. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="7" className="fill-brand" />
      <path
        d="M10 7.5h9.5l4.5 4.5v12.5a1.5 1.5 0 0 1-1.5 1.5H10a1.5 1.5 0 0 1-1.5-1.5V9A1.5 1.5 0 0 1 10 7.5Z"
        className="fill-brand-foreground"
      />
      <path d="M19.5 7.5V12H24" className="fill-brand-foreground" opacity="0.6" />
      <rect x="11.5" y="15" width="9" height="1.6" rx="0.8" className="fill-brand" opacity="0.55" />
      <rect x="11.5" y="18.5" width="6" height="1.6" rx="0.8" className="fill-brand" opacity="0.55" />
      <circle cx="23" cy="23" r="5" className="fill-accent stroke-brand" strokeWidth="1.5" />
      <path
        d="M20.9 23.1l1.4 1.4 2.8-2.9"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2 text-lg font-semibold tracking-tight", className)}
    >
      <LogoMark />
      <span>{siteConfig.name}</span>
    </Link>
  );
}
