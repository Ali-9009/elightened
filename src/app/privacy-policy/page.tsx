import LegalPage from "@/components/LegalPage";
import { privacySections } from "@/data/policies";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Elightened collects, uses, manages, and protects your personal information and respects your privacy choices.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={privacySections}
      lastUpdated="December 7, 2026"
    />
  );
}
