import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing that grows with you.",
};

type Cell = boolean | string;
const comparison: { feature: string; values: [Cell, Cell, Cell] }[] = [
  { feature: "Invoices per month", values: ["5", "Unlimited", "Unlimited"] },
  { feature: "Clients", values: ["3", "Unlimited", "Unlimited"] },
  { feature: "Online card & bank payments", values: [true, true, true] },
  { feature: "Recurring invoices", values: [false, true, true] },
  { feature: "Automatic payment reminders", values: [false, true, true] },
  { feature: "Receipt scanning", values: ["10 / month", "500 / month", "Unlimited"] },
  { feature: "Multi-currency", values: [false, true, true] },
  { feature: "Profit & loss and tax reports", values: [false, true, true] },
  { feature: "Team members", values: ["1", "1", "Up to 10"] },
  { feature: "Accountant access", values: [false, false, true] },
  { feature: "Support", values: ["Email", "Priority email", "Priority phone"] },
];

function renderCell(value: Cell) {
  if (value === true) return <Check className="mx-auto size-5 text-brand" aria-label="Included" />;
  if (value === false)
    return <Minus className="mx-auto size-5 text-muted-foreground/50" aria-label="Not included" />;
  return value;
}

export default function PricingPage() {
  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Pricing that pays for itself"
            description="Start free with your first clients. Every paid plan includes a 30-day free trial."
            className="mb-10"
          />
          <PricingTable />
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <h2 className="text-center text-2xl font-bold tracking-tight">Compare plans</h2>
          <div className="mt-10 relative overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th scope="col" className="px-6 py-4 text-left font-semibold">
                    Feature
                  </th>
                  {["Solo", "Pro", "Business"].map((p) => (
                    <th key={p} scope="col" className="px-6 py-4 text-center font-semibold">
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="px-6 py-4 text-left font-medium">
                      {row.feature}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="px-6 py-4 text-center text-muted-foreground">
                        {renderCell(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="bg-muted/40 py-20">
        <Container>
          <SectionHeading title="Questions about pricing?" className="mb-12" />
          <Faq />
        </Container>
      </section>
    </>
  );
}
