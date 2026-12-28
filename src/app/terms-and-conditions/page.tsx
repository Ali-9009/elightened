import LegalPage from "@/components/LegalPage";
import { termsSections } from "@/data/policies";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Review Elightened Amino Research terms and conditions covering research peptide purchases, vial handling, laboratory use, batch documentation, shipping, and customer responsibilities.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={termsSections}
      lastUpdated="December 7, 2026"
    />
  );
}
