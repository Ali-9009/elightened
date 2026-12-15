import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms governing access to Elightened, research compound purchases, account responsibilities, and website services.",
};

const sections = [
  {
    title: "Acceptance of Terms & Research Use",
    paragraphs: [
      "Welcome to Elightened. These Terms & Conditions govern access to our website, the purchase of research compounds, and the use of our services. By accessing our website or placing an order, you agree to these terms and confirm that you are at least 21 years of age and purchasing products exclusively for legitimate scientific, analytical, or laboratory research. All compounds supplied by Elightened are strictly intended for research purposes and are not intended for human or animal consumption, clinical use, diagnostic procedures, medical treatment, or therapeutic applications. Customers are responsible for ensuring that products are handled, stored, and utilized appropriately within qualified research environments, following established laboratory safety procedures and complying with all applicable laws and regulations. Personal, clinical, or unauthorized use of our products is prohibited.",
    ],
  },
  {
    title: "Product Information, Orders & Payments",
    paragraphs: [
      "Elightened strives to provide accurate product descriptions, specifications, imagery, and available analytical documentation. Certificates of Analysis and supporting laboratory reports may vary between individual products and batches, and customers should consult the relevant documentation before conducting research. Information published on our website is provided exclusively for research-related purposes and does not constitute medical, pharmaceutical, or therapeutic advice. All orders are subject to product availability and acceptance, and an order confirmation does not guarantee final fulfillment. We reserve the right to decline or cancel orders involving pricing errors, inventory limitations, suspected unauthorized activity, or violations of these terms, subject to applicable law. Unless otherwise stated, all prices are displayed in United States Dollars (USD), with applicable taxes, shipping charges, and discounts presented during checkout. Pricing and promotional offers may be revised for future purchases without prior notice.",
    ],
  },
  {
    title: "Shipping, Returns & Order Responsibility",
    paragraphs: [
      "Orders placed through Elightened are processed and dispatched in accordance with our published Shipping Policy. Customers are responsible for providing complete and accurate billing, account, and shipping information before completing their purchase. Delivery estimates are approximate and may be affected by carrier operations, weather conditions, public holidays, or other circumstances beyond our reasonable control. Due to the specialized nature of laboratory research compounds, restrictions on returns may apply to maintain product integrity, storage standards, and appropriate handling conditions. Refunds, cancellations, and replacement requests are governed by our published Returns and Refunds Policy and applicable consumer protection requirements. Customers who receive damaged, incorrect, or incomplete shipments should promptly contact our support team with their order information and relevant details so that the matter can be reviewed.",
    ],
  },
  {
    title: "Account Security, Intellectual Property & Privacy",
    paragraphs: [
      "Customers are responsible for maintaining the confidentiality of their account information, safeguarding login credentials, and promptly reporting any suspected unauthorized access or unusual account activity to our support team. The Elightened website contains branding, logos, product imagery, graphics, written materials, and other content owned by or licensed to Elightened and protected under applicable intellectual property laws. Unauthorized copying, reproduction, modification, distribution, or commercial exploitation of protected materials is prohibited unless authorized by the relevant rights holder or permitted by applicable law. Personal information collected or submitted through our website is handled in accordance with our published Privacy Policy, which provides further information regarding data collection, processing, retention, and available privacy choices.",
    ],
  },
  {
    title: "Limitation of Liability & Policy Updates",
    paragraphs: [
      "To the extent permitted by applicable law, Elightened shall not be liable for losses arising from improper product handling, incorrect storage, misuse, or unauthorized applications of research compounds. Scientific and experimental outcomes depend on research methodology, laboratory conditions, individual procedures, and other variables; therefore, we do not guarantee specific experimental results. Nothing in these Terms & Conditions excludes or restricts liability where such exclusions or restrictions are prohibited by law. Elightened reserves the right to revise these terms to reflect changes in business operations, website functionality, or applicable legal requirements. Updated terms will be published on this page with a revised effective date and will apply in accordance with applicable law. Customers requiring clarification regarding these terms, research products, or order-related concerns may contact our support team through the Contact page.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={sections}
      lastUpdated="December 7, 2026"
    />
  );
}
