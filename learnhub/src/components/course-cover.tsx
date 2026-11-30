import { Camera, Code2, Megaphone, Palette, TrendingUp } from "lucide-react";
import type { Course, CourseCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

const icons: Record<CourseCategory, React.ComponentType<{ className?: string }>> = {
  Design: Palette,
  Development: Code2,
  Business: TrendingUp,
  Photography: Camera,
  Marketing: Megaphone,
};

/** A course cover made only from CSS gradients and shapes, so no image files are needed. */
export function CourseCover({
  course,
  className,
  compact,
  children,
}: {
  course: Pick<Course, "cover" | "category" | "title">;
  className?: string;
  /** Smaller thumbnail without the category icon. */
  compact?: boolean;
  children?: React.ReactNode;
}) {
  const Icon = icons[course.category];
  return (
    <div
      className={cn("relative aspect-[16/9] overflow-hidden text-white", className)}
      style={{ background: course.cover }}
      aria-hidden="true"
    >
      <span className="absolute -top-8 -right-8 size-32 rounded-full border-[14px] border-white/15" />
      <span className="absolute -bottom-10 left-6 size-24 rounded-full bg-white/10" />
      <span
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      {!compact && (
        <span className="absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
          <Icon className="size-5" />
        </span>
      )}
      {children}
    </div>
  );
}
