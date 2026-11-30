import type { DocStatus } from "@/lib/data";

/** Badge tone for each document status. */
export const statusTone: Record<DocStatus, "neutral" | "brand" | "success"> = {
  Draft: "neutral",
  "In review": "brand",
  Published: "success",
};
