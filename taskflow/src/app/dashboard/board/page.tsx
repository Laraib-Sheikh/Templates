import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { tasks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { KanbanBoard } from "./kanban-board";

export const metadata: Metadata = { title: "Board" };

export default function BoardPage() {
  return (
    <>
      <PageHeader
        title="Sprint board"
        description="Sprint 24 · Nov 24 – Dec 5. Use the arrow buttons on a card to move it between columns."
        actions={
          <Button>
            <Plus className="size-4" aria-hidden="true" /> Add task
          </Button>
        }
      />
      <KanbanBoard initialTasks={tasks} />
    </>
  );
}
