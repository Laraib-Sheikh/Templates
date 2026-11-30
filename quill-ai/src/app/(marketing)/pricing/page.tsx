import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Plans for solo marketers and content teams.",
};

type Cell = boolean | string;
const comparison: { feature: string; values: [Cell, Cell, Cell] }[] = [
  { feature: "Words per month", values: ["10,000", "100,000", "Unlimited"] },
  { feature: "Brand voices", values: ["1", "5", "Unlimited"] },
  { feature: "Templates", values: ["30+", "90+", "90+ and custom"] },
  { feature: "SEO briefs", values: [false, true, true] },
  { feature: "Plagiarism checker", values: [false, true, true] },
  { feature: "Browser and Docs add-ons", values: [false, true, true] },
  { feature: "Approval workflow", values: [false, false, true] },
  { feature: "SSO & admin controls", values: [false, false, true] },
  { feature: "Support", values: ["Help center", "Priority email", "Dedicated manager"] },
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
            title="Plans for every content calendar"
            description="Start free, upgrade when you're ready. Every paid plan includes a 7-day free trial."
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
                  {["Free", "Pro", "Team"].map((p) => (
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
