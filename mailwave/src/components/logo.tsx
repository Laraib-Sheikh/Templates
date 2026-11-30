import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        "flex items-center gap-2.5 rounded-lg text-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon",
        className,
      )}
    >
      <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
        {/* Envelope */}
        <rect x="2" y="6" width="24" height="17" rx="4" fill="none" stroke="var(--neon)" strokeWidth="1.6" />
        <path d="m3.5 8.5 10.5 7 10.5-7" fill="none" stroke="var(--neon)" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Wave */}
        <path
          d="M5 20.5c2.2-2.4 4.2-2.4 6 0s3.8 2.4 6 0 3.8-2.4 6 0"
          fill="none"
          stroke="var(--wave-2)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {site.name}
    </a>
  );
}
