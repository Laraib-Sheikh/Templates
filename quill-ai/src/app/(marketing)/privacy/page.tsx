import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        {
          heading: "Information we collect",
          body: "{name} collects the information you provide when you create an account, such as your name and email address, along with usage data that helps us improve the product.",
        },
        {
          heading: "How we use information",
          body: "We use your information to provide and improve the service, communicate with you, and keep your account secure. We never sell your personal data.",
        },
        {
          heading: "Data retention",
          body: "We keep your data for as long as your account is active. You can request deletion of your account and data at any time.",
        },
        {
          heading: "Contact",
          body: "If you have questions about this policy, contact the {name} team using the details on our contact page.",
        },
      ]}
    />
  );
}
