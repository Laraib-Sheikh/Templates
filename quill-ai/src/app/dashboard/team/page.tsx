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
        description="Invite writers and editors, set roles and see who’s using their words."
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
