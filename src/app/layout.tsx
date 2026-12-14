import ButtonHoverEffect from "@/components/ButtonHoverEffect";
import CartShell from "@/components/cart/CartShell";
import FloatingCart from "@/components/FloatingCart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NewsletterPopup from "@/components/NewsletterPopup";
import ResearcherGate from "@/components/ResearcherGate";
import "@/styles/globals.css";

const siteUrl = "https://your-actual-domain.com";
const ogImage = "/assets-e/og-image.png";

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),

  title: {
    default: "Elightened | Premium Research Peptides",
    template: "%s | Elightened",
  },

  description:
    "Explore research peptides at Elightened. Discover compounds intended exclusively for laboratory research and scientific applications.",

  applicationName: "Elightened",

  keywords: [
    "Elightened",
    "Research Peptides",
    "Laboratory Research",
    "Research Compounds",
    "Scientific Research",
    "Biotechnology",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Elightened | Premium Research Peptides",
    description:
      "Precision that advances research. Explore our collection of research peptides and laboratory compounds.",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: "Elightened",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Elightened — Premium Research Peptides",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Elightened | Premium Research Peptides",
    description:
      "Precision that advances research. Explore our research peptide collection.",
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      style={
        {
          "--font-manrope": '"Manrope", sans-serif',
          "--font-dm-sans": '"DM Sans", sans-serif',
        } as React.CSSProperties
      }
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="antialiased">
        {/* Always mounted — including on Researcher Gate */}
        <ButtonHoverEffect />

        <ResearcherGate>
          <CartShell>
            <NewsletterPopup />
            <FloatingCart />
            <Header />

            {children}

            <Footer />
          </CartShell>
        </ResearcherGate>
      </body>
    </html>
  );
}
