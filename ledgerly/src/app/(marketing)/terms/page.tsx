import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      sections={[
        {
          heading: "Acceptance of terms",
          body: "By accessing or using {name}, you agree to be bound by these terms. If you do not agree, do not use the service.",
        },
        {
          heading: "Accounts",
          body: "You are responsible for keeping your account credentials secure and for all activity that happens under your account.",
        },
        {
          heading: "Payments",
          body: "Paid plans are billed in advance on a monthly or yearly basis. You can cancel at any time, and your plan stays active until the end of the billing period.",
        },
        {
          heading: "Termination",
          body: "We may suspend or terminate accounts that violate these terms. You may stop using {name} at any time.",
        },
      ]}
    />
  );
}
