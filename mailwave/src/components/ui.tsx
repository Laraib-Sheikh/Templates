import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./effects";

export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props} />;
}

export function NeonButton({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
        variant === "solid"
          ? "bg-neon text-neon-ink hover:shadow-[0_0_32px_-4px_var(--neon)]"
          : "border border-line text-text hover:border-neon/60 hover:text-neon",
        className,
      )}
    >
      {children}
      <ArrowUpRight
        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

/** Numbered section header: `[01] — Products` plus a big title. */
export function SectionHeader({
  index,
  label,
  title,
  description,
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("grid gap-6 lg:grid-cols-12 lg:gap-10", className)}>
      <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-dim uppercase lg:col-span-3 lg:items-start lg:pt-3">
        <span className="text-neon">[{index}]</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        {label}
      </div>
      <div className="lg:col-span-9">
        <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {description && <p className="mt-5 max-w-2xl text-lg text-dim text-pretty">{description}</p>}
      </div>
    </Reveal>
  );
}

/** Renders `*word*` segments in neon. */
export function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") ? (
          <span key={i} className="text-neon text-glow">
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-faint",
        className,
      )}
      {...props}
    />
  );
}
