import type { Metadata } from "next";
import { CircleCheck, Clock, FilePlus, TriangleExclamationPoint } from "lucide-react";
import { invoices, type InvoiceStatus } from "@/lib/data";
import { cn, formatMoney } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { InvoicesTable } from "./invoices-table";

export const metadata: Metadata = { title: "Invoices" };

const summary: { status: InvoiceStatus; icon: typeof Clock; className: string }[] = [
  { status: "Paid", icon: CircleCheck, className: "bg-success/10 text-success" },
  { status: "Pending", icon: Clock, className: "bg-warning/10 text-warning" },
  { status: "Overdue", icon: TriangleExclamationPoint, className: "bg-danger/10 text-danger" },
];

export default function InvoicesPage() {
  return (
    <>
      <PageHeader
        title="Invoices"
        description="Track what you’ve billed, what’s paid and who still owes you."
        actions={
          <Button>
            <FilePlus className="size-4" aria-hidden="true" /> New invoice
          </Button>
        }
      />

      <div className="mb-4 grid gap-4 md:grid-cols-3">
        {summary.map((s) => {
          const list = invoices.filter((i) => i.status === s.status);
          const sum = list.reduce((acc, i) => acc + i.amount, 0);
          return (
            <Card key={s.status} className="flex items-center gap-4 p-5">
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-md", s.className)}>
                <s.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">
                  {s.status} · {list.length} {list.length === 1 ? "invoice" : "invoices"}
                </p>
                <p className="text-xl font-semibold tracking-tight">{formatMoney(sum)}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <InvoicesTable invoices={invoices} />
    </>
  );
}
