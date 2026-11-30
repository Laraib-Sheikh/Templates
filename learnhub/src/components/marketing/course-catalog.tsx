"use client";

import { useState } from "react";
import { Clock, PlayCircle, Star, Users } from "lucide-react";
import type { Course, CourseCategory } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { CourseCover } from "@/components/course-cover";

/** Filterable course grid for the landing page. */
export function CourseCatalog({ courses }: { courses: Course[] }) {
  const categories = ["All", ...new Set(courses.map((c) => c.category))] as ("All" | CourseCategory)[];
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const visible = courses.filter((c) => active === "All" || c.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter courses by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active === c
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {visible.map((c) => (
          <li key={c.id}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
              <CourseCover course={c}>
                <span className="absolute top-3 left-3 rounded-full bg-black/30 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                  {c.level}
                </span>
                <PlayCircle className="absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-90" />
              </CourseCover>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold tracking-wide text-brand uppercase">{c.category}</p>
                <h3 className="mt-1 font-semibold text-balance">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">by {c.instructor}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3.5 fill-accent text-accent" aria-hidden="true" />
                    <span className="font-semibold text-foreground">{c.rating.toFixed(1)}</span>
                    <span className="sr-only">out of 5</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="size-3.5" aria-hidden="true" /> {c.students.toLocaleString("en-US")} students
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" /> {c.hours} h
                  </span>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-lg font-bold tabular-nums">{formatCurrency(c.price)}</span>
                  <span className="text-sm text-muted-foreground">{c.lessons} lessons</span>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
