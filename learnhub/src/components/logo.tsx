import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** An open book with an amber spark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="8" className="fill-brand" />
      <g
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand-foreground"
      >
        <path d="M6 11c3.3-1 6.6-.6 10 1.7 3.4-2.3 6.7-2.7 10-1.7v12c-3.3-1-6.6-.6-10 1.7-3.4-2.3-6.7-2.7-10-1.7V11Z" />
        <path d="M16 12.7v12" />
      </g>
      <circle cx="25" cy="7" r="3.2" className="fill-accent" />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2 text-lg font-bold", className)}>
      <LogoMark />
      <span>{siteConfig.name}</span>
    </Link>
  );
}
