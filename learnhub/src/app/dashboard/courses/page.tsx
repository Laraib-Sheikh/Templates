import type { Metadata } from "next";
import { BookOpen, Clock, MoreHorizontal, Plus, Star, Users, Wallet } from "lucide-react";
import { courses } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { CourseCover } from "@/components/course-cover";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  const published = courses.filter((c) => c.status === "Published").length;

  return (
    <>
      <PageHeader
        title="Courses"
        description={`${published} published · ${courses.length - published} in draft`}
        actions={
          <Button>
            <Plus className="size-4" aria-hidden="true" /> New course
          </Button>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {courses.map((c) => {
          const updated = new Date(c.updated + "T00:00:00").toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          });
          return (
            <li key={c.id}>
              <Card className="flex h-full flex-col overflow-hidden">
                <div className="relative">
                  <CourseCover course={c} />
                  <Badge
                    tone={c.status === "Published" ? "success" : "neutral"}
                    className="absolute top-3 left-3 bg-card/90 shadow-sm backdrop-blur-sm"
                  >
                    {c.status}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-semibold text-balance">{c.title}</h2>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {c.category} · {c.level} · Updated {updated}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`More options for ${c.title}`}
                      className="-mt-1 -mr-2 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <MoreHorizontal className="size-4" aria-hidden="true" />
                    </button>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg bg-muted/60 p-3">
                      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Users className="size-3.5" aria-hidden="true" /> Students
                      </dt>
                      <dd className="mt-1 font-semibold tabular-nums">{c.students.toLocaleString("en-US")}</dd>
                    </div>
                    <div className="rounded-lg bg-muted/60 p-3">
                      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Wallet className="size-3.5" aria-hidden="true" /> Revenue
                      </dt>
                      <dd className="mt-1 font-semibold tabular-nums">{formatCurrency(c.revenue)}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="size-3.5" aria-hidden="true" /> {c.lessons} lessons
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" /> {c.hours} h
                    </span>
                    {c.rating > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Star className="size-3.5 fill-accent text-accent" aria-hidden="true" />
                        {c.rating.toFixed(1)}
                        <span className="sr-only">out of 5</span>
                      </span>
                    )}
                    <span className="ml-auto font-semibold text-foreground tabular-nums">
                      {formatCurrency(c.price)}
                    </span>
                  </div>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </>
  );
}
