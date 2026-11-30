import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Calendar page with a check mark: "booked". */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="10" className="fill-brand" />
      <g
        fill="none"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand-foreground"
      >
        <rect x="7.5" y="9.5" width="17" height="15" rx="3.5" />
        <path d="M12 7v4.5M20 7v4.5" />
        <path d="m12.5 17.8 2.4 2.4 4.6-5" />
      </g>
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
