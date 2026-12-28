// Import the relevant array as "sections" in each existing LegalPage route.
type PolicySection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export const privacySections: PolicySection[] = [
  {
    title: "Information You Share With Elightened",
    paragraphs: [
      "This policy explains how Elightened Amino Research handles personal information when you browse our research peptides, order vials, look up a Certificate of Analysis (COA), or contact us.",
      "The information we collect depends on what you do on the site. It may include the following details.",
    ],
    items: [
      "Account and contact details, including your name, email address, and billing and shipping addresses.",
      "Order details, including the peptide name, amount per vial, number of vials, payment status, and shipment tracking information.",
      "Support correspondence, including any batch numbers, vial label photos, packaging photos, or laboratory report requests you send us.",
    ],
  },
  {
    title: "How We Use Order and Batch Information",
    paragraphs: [
      "We use your information to manage your account, process payments, pack and ship orders, send order updates, and resolve delivery issues. We also use relevant records to detect fraud and protect the site.",
      "If you ask about a COA, we may use the product name and batch number from the vial to identify the relevant report. When sending a label photo, please keep the batch number visible and cover unrelated personal information.",
    ],
  },
  {
    title: "Browser Storage, Cookies and Email",
    paragraphs: [
      "Our site uses local storage in your browser to remember whether you accepted the researcher confirmation. Clearing site data or using a different browser may cause that prompt to appear again.",
      "We may collect your IP address, browser and device details, referring pages, and browsing activity. Cookies and analytics tools may help us remember preferences, keep site features working, and understand how visitors use the catalog. You can manage cookies and site storage in your browser settings. Blocking them may affect some features.",
      "If you request our newsletter, we use the email address you provide for research updates and offers. You can contact us to stop promotional emails. We may still send messages about your orders or support requests.",
    ],
  },
  {
    title: "Sharing and Protecting Your Information",
    paragraphs: [
      "Elightened does not sell personal information. We share relevant details with service providers that help us process payments, fulfill orders, deliver packages, host the website, and maintain its systems. For example, a carrier needs your shipping details to deliver your order.",
      "We may disclose information when required by law. We use administrative and technical safeguards to protect personal information, although no online service can guarantee complete security.",
    ],
  },
  {
    title: "Retention and Privacy Requests",
    paragraphs: [
      "We keep personal information for as long as reasonably necessary to complete orders, respond to questions about batches or shipments, maintain business records, meet legal obligations, and resolve disputes.",
      "Depending on where you live, you may have the right to access, correct, or delete certain information, or to limit how we use it. To make a request, use our Contact page and identify the account or order involved. Please do not send passwords or full payment card numbers.",
      "We publish changes to this policy here and update the date shown on this page.",
    ],
  },
];

export const returnsSections: PolicySection[] = [
  {
    title: "Final Sale of Research Peptide Vials",
    paragraphs: [
      "Once a vial leaves our custody, we cannot verify how it was handled or stored. For that reason, Elightened Amino Research does not accept returns of research peptides, including unopened vials. Sales are final, and refunds are generally unavailable except where required by law.",
      "Before checkout, confirm the peptide name, amount per vial, and number of vials. If the shipment arrives damaged, incomplete, or different from your order, follow the steps below. This policy does not limit your legal rights.",
    ],
  },
  {
    title: "Broken Vials or Damaged Seals",
    paragraphs: [
      "If a vial arrives cracked, broken, leaking, or with a visibly damaged seal, do not use it. Contact us through the Contact page within 48 hours of delivery. Include the following information where it is safe to do so.",
    ],
    items: [
      "Your order number and delivery date.",
      "The affected peptide, amount per vial, and number of damaged vials.",
      "Clear photos of the damage and packaging, including the batch number if readable. Do not handle broken glass to take a photo.",
    ],
  },
  {
    title: "Wrong Peptide, Vial Amount or Quantity",
    paragraphs: [
      "Compare the labels on the vials with your order confirmation. If a product is missing, the peptide name differs, or the amount per vial is incorrect, contact us within 48 hours of delivery.",
      "Tell us what you ordered and what arrived. Include your order number and, if available, a photo of the label or packing slip. Set aside any incorrectly labeled or unexpected vial while we review the discrepancy.",
    ],
  },
  {
    title: "Lost or Undelivered Packages",
    paragraphs: [
      "If your shipment appears lost, send us the order number and tracking number. We will check the shipment with the carrier and arrange a replacement once the carrier confirms the loss.",
      "If tracking shows delivery but you cannot locate the package, contact us for help. A delivered scan does not automatically qualify an order for replacement.",
    ],
  },
  {
    title: "How We Resolve Verified Issues",
    paragraphs: [
      "We review the order record, the details you provide, and any relevant carrier information. Once we verify transit damage or a packing error, we will send the replacement, correct product, or missing vials at no additional cost.",
      "If your concern is a batch number that does not match a COA, send us the vial label and the report reference so we can check the documentation.",
    ],
  },
];

export const shippingSections: PolicySection[] = [
  {
    title: "Shipping Research Peptides Within the US",
    paragraphs: [
      "Elightened Amino Research ships research peptide vials to domestic addresses within the United States. Before submitting your order, check the recipient name, street address, ZIP code, and any suite, building, or laboratory receiving details.",
    ],
  },
  {
    title: "Processing and Dispatch",
    paragraphs: [
      "We generally prepare and dispatch orders within 1–2 business days after payment confirmation. We typically begin processing weekend and public holiday orders on the next business day.",
      "Processing time covers preparation before the carrier receives your package. Carrier transit time is separate. Product availability and order volume may affect dispatch. If we cannot ship within the promised time, we will offer the delay or cancellation and refund options required by applicable law.",
    ],
  },
  {
    title: "Standard Shipping Rates",
    paragraphs: [
      "Standard shipping is charged per order, regardless of the number of vials. Review the shipping charge shown at checkout before you place your order.",
    ],
    items: [
      "Orders of $200 or less qualify for a flat standard shipping rate of $9.95.",
      "Orders over $200 qualify for free standard shipping within the United States.",
    ],
  },
  {
    title: "Tracking Your Shipment",
    paragraphs: [
      "Once your order ships, use the tracking details provided, when available, to follow the package. You can also check the Track Order page using your order number and billing email.",
      "Delivery dates are estimates. Carrier schedules, destination, weather, and holidays can affect when the package arrives.",
    ],
  },
  {
    title: "Checking Your Delivery",
    paragraphs: [
      "When your package arrives, compare the peptide names, labeled amounts, and vial count with your order confirmation. Check the outer packaging and visible seals for damage.",
      "Report damaged, incorrect, or missing items through our Contact page within 48 hours of delivery. For a delayed or lost package, include the order number and tracking details. See our Returns and Refunds Policy for replacement conditions.",
    ],
  },
];

export const termsSections: PolicySection[] = [
  {
    title: "Eligibility and Research Use Only",
    paragraphs: [
      "These terms govern your use of the Elightened Amino Research website and purchases made through it. By accessing the site or placing an order, you agree to these terms and confirm that you are at least 21 years old and a qualified researcher purchasing exclusively for legitimate laboratory or in-vitro research.",
      "Our peptides are for research use only. Human or animal consumption, personal use, administration to humans or animals, clinical or diagnostic use, and medical, therapeutic, or veterinary applications are prohibited.",
      "You are responsible for complying with applicable laws and your laboratory’s requirements for receiving, handling, storing, and disposing of research materials.",
    ],
  },
  {
    title: "Vial Labels and Certificates of Analysis",
    paragraphs: [
      "Each product listing identifies the research compound and available vial options. The amount shown in milligrams describes the labeled quantity of material in a vial. It is not a dosing instruction.",
      "When reviewing a Certificate of Analysis (COA), match the product name and batch number on the report to the vial label. A report applies to the batch it identifies. If the details differ or you cannot locate the correct report, contact us before relying on the document.",
      "Product descriptions, photographs, and analytical reports are provided for research reference. They do not constitute medical advice or establish suitability for human or animal use.",
    ],
  },
  {
    title: "Orders, Pricing and Payment",
    paragraphs: [
      "Check your selected compound, amount per vial, quantity, and delivery details before submitting an order. Prices are in US dollars unless otherwise stated. Checkout displays applicable discounts, taxes, and shipping charges.",
      "An order confirmation acknowledges receipt of your order. Fulfillment depends on availability and acceptance. Subject to applicable law, we may decline or cancel orders for inventory shortages, pricing errors, suspected unauthorized activity, or violations of these terms. Prices and promotions may change for future orders.",
    ],
  },
  {
    title: "Shipping, Returns and Replacements",
    paragraphs: [
      "Our Shipping Policy explains processing times, domestic shipping charges, and tracking. You are responsible for supplying accurate billing and delivery information.",
      "Research peptide sales are generally final. Report damaged, incorrect, or missing vials within 48 hours of delivery so we can review the issue. Our Returns and Refunds Policy explains the replacement process. Any rights or remedies required by applicable law remain available.",
    ],
  },
  {
    title: "Accounts, Privacy and Website Content",
    paragraphs: [
      "Keep your account credentials confidential and notify us promptly if you suspect unauthorized access. Our Privacy Policy explains how we handle information associated with your account, purchases, and requests for batch documentation.",
      "Elightened or its licensors own the protected branding, product images, graphics, and written materials on this website. You may not copy, modify, distribute, or commercially exploit protected content without permission unless the law allows it.",
    ],
  },
  {
    title: "Research Outcomes and Responsibility",
    paragraphs: [
      "Research results depend on the methods, conditions, and materials used. Elightened does not guarantee a particular experimental outcome.",
      "To the extent permitted by law, Elightened is not liable for losses arising from improper storage, mishandling, misuse, or unauthorized applications of research peptides. These terms do not exclude or limit liability where the law prohibits doing so.",
    ],
  },
  {
    title: "Changes and Questions",
    paragraphs: [
      "We may revise these terms as our products, services, or legal obligations change. We will publish revisions here with an updated date. Changes apply in accordance with applicable law.",
      "For questions about these terms, a vial label, or a batch report, use the Contact page. Include the product name and batch number when relevant.",
    ],
  },
];
