import type { Metadata } from "next";
import { UserPlus } from "lucide-react";
import { courses, students } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { StudentsTable } from "./students-table";

export const metadata: Metadata = { title: "Students" };

export default function StudentsPage() {
  return (
    <>
      <PageHeader
        title="Students"
        description="Track enrollments and progress across all of your courses."
        actions={
          <Button variant="secondary">
            <UserPlus className="size-4" aria-hidden="true" /> Invite students
          </Button>
        }
      />
      <StudentsTable
        students={students}
        courses={courses.map((c) => ({ id: c.id, title: c.title }))}
      />
    </>
  );
}
