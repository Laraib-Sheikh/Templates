import type { Metadata } from "next";
import { UserPlus } from "lucide-react";
import { members } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { TeamTable } from "./team-table";

export const metadata: Metadata = { title: "Team" };

export default function TeamPage() {
  return (
    <>
      <PageHeader
        title="Team"
        description="Everyone in your workspace, where they are and what they’re working on."
        actions={
          <Button>
            <UserPlus className="size-4" aria-hidden="true" /> Invite member
          </Button>
        }
      />
      <TeamTable members={members} />
    </>
  );
}
