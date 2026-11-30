import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Pipeline mark: three stage bars narrowing into a closed deal. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="7" className="fill-brand" />
      <rect x="6" y="8" width="20" height="4" rx="2" className="fill-brand-foreground" />
      <rect x="9" y="14" width="14" height="4" rx="2" className="fill-brand-foreground" opacity="0.8" />
      <rect x="12" y="20" width="8" height="4" rx="2" className="fill-brand-foreground" opacity="0.6" />
      <circle cx="24" cy="22" r="3.5" className="fill-brand-foreground" />
      <path
        d="m22.4 22 1.1 1.1 2-2.1"
        className="stroke-brand"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2 text-lg font-bold tracking-tight", className)}>
      <LogoMark />
      <span>{siteConfig.name}</span>
    </Link>
  );
}
