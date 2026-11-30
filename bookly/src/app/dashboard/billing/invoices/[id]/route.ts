import { siteConfig } from "@/config/site";
import { formatIso } from "@/lib/dates";
import { formatCurrency } from "@/lib/utils";
import { requireBusiness } from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";

/** Plain-text invoice download. Swap for your payment provider's PDF link if you have one. */
export async function GET(_req: Request, ctx: RouteContext<"/dashboard/billing/invoices/[id]">) {
  const { id } = await ctx.params;
  const { user, business } = await requireBusiness();
  const inv = await (await getDb()).one<{ id: string; date: string; description: string; amount: number; status: string }>(
    "SELECT id, date, description, amount, status FROM invoices WHERE id = ? AND business_id = ?",
    id,
    business.id,
  );
  if (!inv) return new Response("Not found", { status: 404 });

  const body = [
    `${siteConfig.name} invoice ${inv.id}`,
    "",
    `Date:     ${formatIso(inv.date, { month: "long", day: "numeric", year: "numeric" })}`,
    `Billed to: ${business.name} (${user.email})`,
    "",
    `${inv.description.padEnd(40)} ${formatCurrency(inv.amount)}`,
    "",
    `Status:   ${inv.status}`,
    `Questions? ${siteConfig.supportEmail}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${inv.id}.txt"`,
    },
  });
}
