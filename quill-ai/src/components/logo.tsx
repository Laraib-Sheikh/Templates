import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Quill mark: a pen nib with an AI spark, on a rounded emerald tile. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="9" className="fill-brand" />
      <path
        d="M21.6 6.5c-5.4 1.2-9.6 5.4-11.4 11.2l-1.6 5.1c-.2.6.4 1.1 1 .9l5-1.7c5.6-1.9 9.6-6.2 10.6-11.6.3-1.6-1-3.1-2.6-3.1-.3 0-.7.1-1 .2Z"
        className="fill-brand-foreground"
      />
      <path
        d="m9.2 23.4 7.4-7.5"
        className="stroke-brand"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="16.8" cy="15.6" r="1.5" className="fill-brand" />
      <path
        d="M24.5 19.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4Z"
        className="fill-brand-foreground"
      />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2 font-serif text-2xl leading-none", className)}
    >
      <LogoMark />
      <span>{siteConfig.name}</span>
    </Link>
  );
}
