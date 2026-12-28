import LegalPage from "@/components/LegalPage";
import { returnsSections } from "@/data/policies";

export const metadata = {
  title: "Refund & Reship Policy",
  description:
    "Review Elightened's policies regarding returns, refunds, damaged shipments, missing items, and product replacements.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Reship Policy"
      sections={returnsSections}
      lastUpdated="December 7, 2026"
    />
  );
}
