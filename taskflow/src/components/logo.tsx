import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Three stacked, offset cards with a check — a board flowing toward "done". */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="10" className="fill-brand" />
      <rect x="7" y="8" width="10" height="4" rx="2" className="fill-brand-foreground" opacity="0.55" />
      <rect x="10" y="14" width="12" height="4" rx="2" className="fill-brand-foreground" opacity="0.8" />
      <rect x="13" y="20" width="12" height="4" rx="2" className="fill-brand-foreground" />
      <path
        d="M22.5 9.5l1.6 1.6 3-3.2"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand-foreground"
      />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2 text-lg font-bold tracking-tight", className)}
    >
      <LogoMark />
      <span>{siteConfig.name}</span>
    </Link>
  );
}
