import type { Metadata } from "next";
import { CalendarClock, CircleCheck, Plus } from "lucide-react";
import { projects, type ProjectStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { AvatarStack } from "@/components/dashboard/avatar-stack";

export const metadata: Metadata = { title: "Projects" };

const tone: Record<ProjectStatus, "success" | "warning" | "danger" | "brand"> = {
  "On track": "success",
  "At risk": "warning",
  "Off track": "danger",
  Completed: "brand",
};

function formatDue(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ProjectsPage() {
  const active = projects.filter((p) => p.status !== "Completed").length;
  const atRisk = projects.filter((p) => p.status === "At risk" || p.status === "Off track").length;

  return (
    <>
      <PageHeader
        title="Projects"
        description={`${active} active projects · ${atRisk} need attention`}
        actions={
          <Button>
            <Plus className="size-4" aria-hidden="true" /> New project
          </Button>
        }
      />

      <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {projects.map((p) => {
          const pct = Math.round((p.done / p.total) * 100);
          return (
            <li key={p.id}>
              <Card className="relative flex h-full flex-col overflow-hidden p-5">
                <span className={cn("absolute inset-y-0 left-0 w-1.5", p.color)} aria-hidden="true" />
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-semibold">{p.name}</h2>
                  <Badge tone={tone[p.status]} className="shrink-0">
                    {p.status === "Completed" && <CircleCheck className="size-3" aria-hidden="true" />}
                    {p.status}
                  </Badge>
                </div>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>

                <div className="mt-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {p.done} of {p.total} tasks
                    </span>
                    <span className="font-semibold tabular-nums">{pct}%</span>
                  </div>
                  <div
                    className="mt-2 h-2.5 rounded-full bg-muted"
                    role="progressbar"
                    aria-label={`${p.name} progress`}
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={cn(
                        "h-2.5 rounded-full",
                        p.status === "Off track"
                          ? "bg-danger"
                          : p.status === "At risk"
                            ? "bg-warning"
                            : "bg-brand",
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <AvatarStack memberIds={p.memberIds} />
                  <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <CalendarClock className="size-4" aria-hidden="true" />
                    <span className="sr-only">Due</span>
                    <time dateTime={p.due}>{formatDue(p.due)}</time>
                  </p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </>
  );
}
