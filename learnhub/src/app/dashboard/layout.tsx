import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/sidebar";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s · Dashboard" },
  robots: { index: false },
};

/**
 * Add your auth check here (e.g. read the session and `redirect("/login")` when signed out).
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
