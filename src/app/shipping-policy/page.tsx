import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Shipping Policy",
  description:
    "Learn about Elightened's order processing, shipping rates, delivery services, and shipment tracking within the United States.",
};

const sections = [
  {
    title: "Shipping Overview",
    paragraphs: [
      "At Elightened, we are committed to providing dependable shipping services and ensuring that research compounds are carefully prepared for transportation. Each order is handled with attention to product integrity, packaging quality, and accurate fulfillment. We currently offer domestic shipping within the United States. This policy provides information regarding our order processing schedules, shipping charges, delivery expectations, and assistance with shipment-related concerns.",
    ],
  },
  {
    title: "Order Processing & Fulfillment",
    paragraphs: [
      "Orders are generally prepared and dispatched within one to two business days following successful payment confirmation. Orders placed during weekends or public holidays are typically processed on the following business day. Processing times may vary depending on product availability, order volume, and other operational circumstances. Customers are encouraged to review their order details and shipping information before completing checkout to help prevent unnecessary fulfillment delays.",
    ],
  },
  {
    title: "Shipping Charges",
    paragraphs: [
      "Elightened offers standard domestic shipping within the United States at a flat rate of $9.95 per order. Orders exceeding $200 qualify for complimentary standard shipping within the United States. Applicable shipping charges are displayed during the checkout process before the purchase is finalized, allowing customers to review the total cost of their order. Complimentary shipping eligibility is subject to the applicable order requirements.",
    ],
  },
  {
    title: "Delivery & Shipment Tracking",
    paragraphs: [
      "Once an order has been dispatched, delivery is managed by the designated shipping carrier. Actual delivery times may vary depending on the destination, carrier operations, weather conditions, public holidays, and other circumstances beyond our direct control. Customers may use the tracking information provided, when available, to monitor the progress of their shipment. Estimated delivery schedules should be regarded as approximate rather than guaranteed.",
    ],
  },
  {
    title: "Shipping Concerns & Assistance",
    paragraphs: [
      "Customers experiencing delays, damaged deliveries, lost packages, or other shipment-related concerns are encouraged to contact the Elightened support team with their original order number and relevant tracking information. Our team will review the available details and coordinate with the shipping carrier where necessary to assist in resolving the issue. Any eligible replacement requests will be handled in accordance with our published Returns and Refunds Policy.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}
