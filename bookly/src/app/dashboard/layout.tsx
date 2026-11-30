import { Suspense } from "react";
import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/sidebar";
import { UserCard, UserCardSkeleton } from "@/components/dashboard/user-card";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s · Dashboard" },
  robots: { index: false },
};

/**
 * `src/proxy.ts` sends visitors without a session cookie to /login, and every page and
 * Server Action below calls `requireBusiness()`, which validates the session itself.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      userCard={
        <Suspense fallback={<UserCardSkeleton />}>
          <UserCard />
        </Suspense>
      }
    >
      {children}
    </DashboardShell>
  );
}
