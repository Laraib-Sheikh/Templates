import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Per-seat CRM pricing for small sales teams.",
};

type Cell = boolean | string;
const comparison: { feature: string; values: [Cell, Cell, Cell] }[] = [
  { feature: "Users", values: ["1", "Up to 15", "Unlimited"] },
  { feature: "Pipelines", values: ["1", "Unlimited", "Unlimited"] },
  { feature: "Contacts", values: ["250", "Unlimited", "Unlimited"] },
  { feature: "Email and calendar sync", values: [true, true, true] },
  { feature: "Follow-up reminders", values: [false, true, true] },
  { feature: "Revenue forecasting", values: [false, true, true] },
  { feature: "Quotas and leaderboards", values: [false, false, true] },
  { feature: "Roles and audit log", values: [false, false, true] },
  { feature: "Support", values: ["Help center", "Email and chat", "Priority + onboarding call"] },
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
            title="Pricing that grows with your sales team"
            description="Start free, upgrade when you're ready. Every paid plan includes a 14-day free trial."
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
                  {["Solo", "Team", "Growth"].map((p) => (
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
