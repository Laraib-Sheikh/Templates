"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquare, CalendarClock } from "lucide-react";
import {
  columns,
  getMember,
  initials,
  type ColumnId,
  type Priority,
  type Task,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/primitives";

type Direction = "prev" | "next";

const priorityTone: Record<Priority, "danger" | "warning" | "neutral"> = {
  High: "danger",
  Medium: "warning",
  Low: "neutral",
};

const columnAccent: Record<ColumnId, string> = {
  todo: "bg-muted-foreground/60",
  "in-progress": "bg-brand",
  review: "bg-warning",
  done: "bg-success",
};

const order = columns.map((c) => c.id);

function shift(column: ColumnId, dir: Direction): ColumnId | null {
  const i = order.indexOf(column) + (dir === "next" ? 1 : -1);
  return i >= 0 && i < order.length ? order[i] : null;
}

function columnTitle(id: ColumnId) {
  return columns.find((c) => c.id === id)?.title ?? id;
}

/**
 * Kanban board with keyboard-accessible "move" buttons on every card.
 * TODO: persist moves to your backend (e.g. a server action) inside `move`.
 */
export function KanbanBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [announcement, setAnnouncement] = useState("");
  const [focusTarget, setFocusTarget] = useState<{ id: string; dir: Direction } | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  // After a card moves it re-mounts in another column, so put focus back on its button.
  useEffect(() => {
    if (!focusTarget) return;
    const { id, dir } = focusTarget;
    const other: Direction = dir === "next" ? "prev" : "next";
    const el = buttons.current.get(`${id}:${dir}`);
    const target = el && !el.disabled ? el : buttons.current.get(`${id}:${other}`);
    target?.focus();
  }, [focusTarget, tasks]);

  function move(task: Task, dir: Direction) {
    const to = shift(task.column, dir);
    if (!to) return;
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, column: to } : t)));
    setAnnouncement(`${task.title} moved to ${columnTitle(to)}.`);
    setFocusTarget({ id: task.id, dir });
  }

  function registerButton(key: string) {
    return (el: HTMLButtonElement | null) => {
      if (el) buttons.current.set(key, el);
      else buttons.current.delete(key);
    };
  }

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => {
          const items = tasks.filter((t) => t.column === col.id);
          const headingId = `col-${col.id}`;
          return (
            <section
              key={col.id}
              aria-labelledby={headingId}
              className="flex flex-col rounded-2xl border border-border bg-muted/60 p-3"
            >
              <header className="flex items-center gap-2 px-1 pb-3">
                <span className={cn("size-2.5 rounded-full", columnAccent[col.id])} aria-hidden="true" />
                <h2 id={headingId} className="text-sm font-semibold">
                  {col.title}
                </h2>
                <span className="ml-auto rounded-full bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">
                  {items.length}
                  <span className="sr-only"> tasks</span>
                </span>
              </header>

              <ul className="flex flex-1 flex-col gap-3">
                {items.map((task) => {
                  const assignee = getMember(task.assigneeId);
                  const prev = shift(task.column, "prev");
                  const next = shift(task.column, "next");
                  return (
                    <li
                      key={task.id}
                      className="rounded-xl border border-border bg-card p-3.5 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-muted-foreground">{task.id}</span>
                        <Badge tone={priorityTone[task.priority]}>{task.priority}</Badge>
                      </div>
                      <h3
                        className={cn(
                          "mt-2 text-sm font-semibold",
                          task.column === "done" && "text-muted-foreground line-through",
                        )}
                      >
                        {task.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">{task.project}</p>

                      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                        <span
                          className={cn(
                            "flex size-6 items-center justify-center rounded-full text-[10px] font-semibold text-white",
                            assignee.color,
                          )}
                          title={assignee.name}
                        >
                          <span aria-hidden="true">{initials(assignee.name)}</span>
                          <span className="sr-only">Assigned to {assignee.name}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="size-3.5" aria-hidden="true" />
                          <span className="sr-only">Due</span>
                          {task.due}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageSquare className="size-3.5" aria-hidden="true" />
                          {task.comments}
                          <span className="sr-only">comments</span>
                        </span>
                      </div>

                      <div className="mt-3 flex gap-2 border-t border-border pt-3">
                        <button
                          type="button"
                          ref={registerButton(`${task.id}:prev`)}
                          onClick={() => move(task, "prev")}
                          disabled={!prev}
                          aria-label={
                            prev ? `Move “${task.title}” back to ${columnTitle(prev)}` : undefined
                          }
                          className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-border text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:hover:bg-transparent"
                        >
                          <ChevronLeft className="size-3.5" aria-hidden="true" />
                          {prev ? columnTitle(prev) : "Start"}
                        </button>
                        <button
                          type="button"
                          ref={registerButton(`${task.id}:next`)}
                          onClick={() => move(task, "next")}
                          disabled={!next}
                          aria-label={
                            next ? `Move “${task.title}” forward to ${columnTitle(next)}` : undefined
                          }
                          className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-brand-soft text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:bg-muted disabled:text-muted-foreground disabled:opacity-60"
                        >
                          {next ? columnTitle(next) : "Finished"}
                          <ChevronRight className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
                {items.length === 0 && (
                  <li className="rounded-xl border border-dashed border-border px-3 py-8 text-center text-sm text-muted-foreground">
                    Nothing here yet
                  </li>
                )}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
