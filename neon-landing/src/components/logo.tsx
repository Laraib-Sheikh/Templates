import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("flex items-center gap-2.5 text-lg font-semibold tracking-tight", className)}>
      <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
        <rect x="1" y="1" width="26" height="26" rx="8" fill="none" stroke="var(--neon)" strokeWidth="1.5" />
        <path d="M8 18.5 14 7l6 11.5" fill="none" stroke="var(--neon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="19.5" r="1.8" fill="var(--neon)" />
      </svg>
      {site.name}
    </a>
  );
}
