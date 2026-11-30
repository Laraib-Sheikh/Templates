import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        "flex items-center gap-2.5 rounded-lg font-mono text-lg font-semibold tracking-tight uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon",
        className,
      )}
    >
      <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
        {/* Shield */}
        <path
          d="M14 2.5 24 6v7.5c0 6-4.2 10.4-10 12-5.8-1.6-10-6-10-12V6l10-3.5Z"
          fill="none"
          stroke="var(--neon)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Keyhole / crosshair */}
        <circle cx="14" cy="12.5" r="3" fill="none" stroke="var(--neon)" strokeWidth="1.6" />
        <path d="M14 15.5v4.5" stroke="var(--neon)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {site.name}
    </a>
  );
}
