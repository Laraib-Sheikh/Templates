"use client";

import { useMemo, useState } from "react";
import { Award, Search, UserX } from "lucide-react";
import type { Student } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/primitives";

const progressFilters = ["All", "Not started", "In progress", "Completed"] as const;
type ProgressFilter = (typeof progressFilters)[number];

function stage(progress: number): Exclude<ProgressFilter, "All"> {
  if (progress === 0) return "Not started";
  if (progress === 100) return "Completed";
  return "In progress";
}

export function StudentsTable({
  students,
  courses,
}: {
  students: Student[];
  courses: { id: string; title: string }[];
}) {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("all");
  const [filter, setFilter] = useState<ProgressFilter>("All");
  const titles = useMemo(() => new Map(courses.map((c) => [c.id, c.title])), [courses]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter(
      (s) =>
        (course === "all" || s.courseId === course) &&
        (filter === "All" || stage(s.progress) === filter) &&
        (!q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)),
    );
  }, [students, query, course, filter]);

  const avg = rows.length ? Math.round(rows.reduce((sum, s) => sum + s.progress, 0) / rows.length) : 0;

  return (
    <Card>
      <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email"
              aria-label="Search students"
              className="h-9 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            aria-label="Filter by course"
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring sm:w-56"
          >
            <option value="all">All courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-1 relative overflow-x-auto" role="group" aria-label="Filter by progress">
          {progressFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filter === f
                  ? "bg-brand-soft text-brand"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-medium">Student</th>
              <th scope="col" className="px-4 py-3 font-medium">Course</th>
              <th scope="col" className="w-56 px-4 py-3 font-medium">Progress</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Enrolled</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Last active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((s) => {
              const title = titles.get(s.courseId) ?? "Unknown course";
              return (
                <tr key={s.id} className="hover:bg-muted/50">
                  <td className="px-4 py-3">
                    <p className="font-medium">{s.name}</p>
                    <p className="text-muted-foreground">{s.email}</p>
                  </td>
                  <td className="px-4 py-3">{title}</td>
                  <td className="px-4 py-3">
                    {s.progress === 100 ? (
                      <Badge tone="success">
                        <Award className="size-3.5" aria-hidden="true" /> Completed
                      </Badge>
                    ) : (
                      <div className="flex items-center gap-3">
                        <div
                          className="h-2 flex-1 rounded-full bg-muted"
                          role="progressbar"
                          aria-valuenow={s.progress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${s.name} progress in ${title}`}
                        >
                          <div
                            className={cn(
                              "h-2 rounded-full",
                              s.progress >= 75 ? "bg-accent" : "bg-brand",
                            )}
                            style={{ width: `${s.progress}%` }}
                          />
                        </div>
                        <span className="w-9 text-right text-xs font-medium tabular-nums">{s.progress}%</span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground tabular-nums">
                    {new Date(s.enrolled + "T00:00:00").toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{s.lastActive}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <UserX className="size-10 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">No students found</p>
            <p className="text-sm text-muted-foreground">Try a different search or filter.</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-between gap-2 border-t border-border px-4 py-3 text-sm text-muted-foreground">
        <span>
          Showing {rows.length} of {students.length} students
        </span>
        <span>Average progress: {avg}%</span>
      </div>
    </Card>
  );
}
