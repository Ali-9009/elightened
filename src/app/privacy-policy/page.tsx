import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Elightened collects, uses, manages, and protects your personal information and respects your privacy choices.",
};

const sections = [
  {
    title: "Privacy Overview & Information Collection",
    paragraphs: [
      "At Elightened, we respect your privacy and are committed to protecting the personal information you provide when accessing our website, creating an account, placing an order, or communicating with our customer support team. We may collect information including your name, email address, billing details, shipping address, and payment-related information necessary to support your transactions and account activities. Certain technical information may also be collected automatically when you visit our website, such as your IP address, browser type, device information, referral sources, and browsing activity. This Privacy Policy explains how such information may be collected, processed, maintained, and shared in connection with our services.",
    ],
  },
  {
    title: "Use of Information & Website Technologies",
    paragraphs: [
      "Information collected by Elightened is used to facilitate order processing, payment transactions, product fulfillment, customer communications, and account management. We may also use this information to respond to research documentation inquiries, improve website functionality, enhance the browsing experience, prevent fraudulent activity, and maintain the security and reliability of our services. Our website may utilize cookies, analytics tools, and similar technologies to remember user preferences, support essential website features, and understand visitor activity. Customers can manage their cookie preferences through their browser settings, although disabling certain cookies may affect the functionality or availability of some website features.",
    ],
  },
  {
    title: "Information Sharing & Data Security",
    paragraphs: [
      "Elightened does not sell personal information. Information may be shared with trusted third-party service providers where reasonably necessary to support our business operations, including payment processing providers, shipping and fulfillment partners, website hosting services, and technical service providers. Information may also be disclosed to legal or regulatory authorities when required by applicable law. We implement reasonable administrative, technical, and organizational safeguards designed to protect personal information against unauthorized access, alteration, disclosure, or misuse. However, despite reasonable security precautions, no internet-based service, electronic transmission, or digital storage system can guarantee absolute security.",
    ],
  },
  {
    title: "Data Retention & Your Privacy Rights",
    paragraphs: [
      "Personal information collected through our website is retained only for as long as reasonably necessary to fulfill orders, maintain appropriate business records, provide customer support, comply with applicable legal obligations, and resolve disputes. Depending on your jurisdiction and the applicable privacy regulations, you may have certain rights concerning the personal information we maintain. These rights may include requesting access to your information, correcting inaccurate records, requesting the deletion of eligible personal data, restricting certain processing activities, and managing your communication or privacy preferences. Requests concerning personal information will be reviewed and handled in accordance with applicable legal requirements.",
    ],
  },
  {
    title: "Policy Updates & Contact Information",
    paragraphs: [
      "Elightened may periodically revise this Privacy Policy to reflect changes in website functionality, operational practices, technological developments, or applicable legal and regulatory requirements. Any revisions will be published on this page with an updated revision date. Customers are encouraged to review this policy periodically to remain informed about how their personal information may be collected, used, and protected. If you have questions, concerns, or requests relating to this Privacy Policy or the handling of your personal information, please contact our support team through the Contact page. All privacy-related inquiries and requests will be reviewed in accordance with applicable legal requirements.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}
