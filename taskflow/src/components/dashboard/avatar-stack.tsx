import { getMember, initials } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Overlapping member avatars with a "+N" overflow chip. */
export function AvatarStack({
  memberIds,
  max = 4,
  size = "md",
}: {
  memberIds: string[];
  max?: number;
  size?: "sm" | "md";
}) {
  const shown = memberIds.slice(0, max).map(getMember);
  const extra = memberIds.length - shown.length;
  const dim = size === "sm" ? "size-6 text-[10px]" : "size-8 text-xs";

  return (
    <div className="flex items-center">
      <ul className="flex -space-x-2" aria-label={shown.map((m) => m.name).join(", ")}>
        {shown.map((m) => (
          <li
            key={m.id}
            title={m.name}
            className={cn(
              "flex items-center justify-center rounded-full font-semibold text-white ring-2 ring-card",
              dim,
              m.color,
            )}
          >
            <span aria-hidden="true">{initials(m.name)}</span>
          </li>
        ))}
        {extra > 0 && (
          <li
            className={cn(
              "flex items-center justify-center rounded-full bg-muted font-semibold text-muted-foreground ring-2 ring-card",
              dim,
            )}
          >
            +{extra}
          </li>
        )}
      </ul>
    </div>
  );
}
