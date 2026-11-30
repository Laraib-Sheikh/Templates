import type { Metadata } from "next";
import { requireBusiness } from "@/lib/server/auth";
import { getStaff } from "@/lib/server/queries";
import { PageHeader } from "@/components/dashboard/page-header";
import { SettingsForm } from "./settings-form";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { user, business } = await requireBusiness();
  const staff = await getStaff(business.id);
  return (
    <>
      <PageHeader title="Settings" description="Manage your profile, business and team." />
      <SettingsForm user={user} business={business} staff={staff} />
    </>
  );
}
