import LegalPage from "@/components/LegalPage";
import { shippingSections } from "@/data/policies";

export const metadata = {
  title: "Shipping Policy",
  description:
    "Learn about Elightened's order processing, shipping rates, delivery services, and shipment tracking within the United States.",
};

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      sections={shippingSections}
      lastUpdated="December 7, 2026"
    />
  );
}
