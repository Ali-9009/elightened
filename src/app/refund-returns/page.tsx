import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund & Reship Policy",
  description:
    "Review Elightened's policies regarding returns, refunds, damaged shipments, missing items, and product replacements.",
};

const sections = [
  {
    title: "Policy Overview",
    paragraphs: [
      "At Elightened, we are committed to maintaining high standards of product quality, responsible handling, and dependable customer support. Due to the specialized nature of our laboratory research compounds, purchases are subject to a final-sale policy. We recognize that unexpected circumstances may arise during order fulfillment or transportation, and our team is committed to addressing eligible concerns fairly. This policy outlines the conditions under which replacement products may be provided, subject to applicable law.",
    ],
  },
  {
    title: "Returns & Refunds",
    paragraphs: [
      "To preserve the quality, integrity, and traceability of our research compounds, Elightened does not accept product returns. All purchases are considered final, and refunds are not generally available except where required by applicable law. Customers are encouraged to carefully review product descriptions, available strengths, quantities, and order information before completing their purchase. If you experience an issue with your order, please contact our customer support team for assistance in accordance with the replacement conditions described in this policy.",
    ],
  },
  {
    title: "Damaged Products",
    paragraphs: [
      "We take care to ensure that each order is securely packaged before dispatch. If any products arrive damaged during transportation, customers should notify our support team within 48 hours of delivery. Please include your original order number and clear photographs showing the affected products and packaging to assist with our review. Once the damage has been verified, Elightened will arrange replacement of the affected products at no additional cost to the customer.",
    ],
  },
  {
    title: "Lost or Missing Shipments",
    paragraphs: [
      "If an order appears to have been lost during transit, please contact our support team with your order and tracking information. We will coordinate with the shipping carrier to investigate the shipment and determine its status. Once the carrier confirms that the package has been lost, Elightened will arrange a replacement shipment. Packages marked as successfully delivered by the shipping carrier are not automatically eligible for replacement, although customers may contact our team for further assistance with their delivery concerns.",
    ],
  },
  {
    title: "Incorrect or Missing Items",
    paragraphs: [
      "We strive to ensure that every order is fulfilled accurately according to the products and quantities selected at checkout. If you receive an incorrect product or discover that an item is missing from your order, please notify our customer support team within 48 hours of delivery. Provide your original order number and relevant details regarding the discrepancy so that our team can review the fulfillment records. Following verification, Elightened will arrange shipment of the correct or missing product at no additional cost.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Reship Policy"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}
