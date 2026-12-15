import Link from "next/link";
import {
  Plus,
  FlaskConical,
  PackageCheck,
  FileCheck2,
  MessageCircle,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about Elightened research compounds, orders, shipping, and laboratory documentation.",
};

const groups = [
  {
    id: "research",
    title: "Research Compounds",
    icon: FlaskConical,
    items: [
      {
        question: "What are research peptides used for?",
        answer:
          "Research peptides are short chains of amino acids studied in laboratory and analytical environments. Our compounds are supplied exclusively for scientific research.",
      },
      {
        question: "Are your compounds suitable for personal use?",
        answer:
          "No. Elightened products are intended strictly for laboratory research and are not suitable for human or animal consumption.",
      },
      {
        question: "How should I store my compounds?",
        answer:
          "Storage conditions depend on the individual compound. Consult the relevant product documentation and follow established laboratory handling procedures.",
      },
      {
        question: "Do you offer administration guidance?",
        answer:
          "We do not provide dosing or administration instructions. Our products and support are strictly limited to laboratory research applications.",
      },
    ],
  },
  {
    id: "orders",
    title: "Orders & Delivery",
    icon: PackageCheck,
    items: [
      {
        question: "Are quantity discounts available?",
        answer:
          "Any available quantity discounts and promotional pricing are displayed directly on the relevant product page.",
      },
      {
        question: "How much does shipping cost?",
        answer:
          "Shipping costs and available delivery services are calculated at checkout based on your order and destination.",
      },
      {
        question: "Can I update my cart before checkout?",
        answer:
          "Yes. You can change product quantities or remove items from your cart before completing your purchase.",
      },
      {
        question: "How can I track or get help with my order?",
        answer:
          "Use the tracking information provided with your shipment or contact our support team with your order reference for further assistance.",
      },
    ],
  },
  {
    id: "documentation",
    title: "Testing & Certificates",
    icon: FileCheck2,
    items: [
      {
        question: "Where can I access laboratory reports?",
        answer:
          "Explore our COA library to find available Certificates of Analysis and supporting documentation for individual research compounds.",
      },
      {
        question: "What does a Certificate of Analysis contain?",
        answer:
          "A COA may include batch identification, analytical methods, purity measurements, and other relevant laboratory findings.",
      },
      {
        question: "Can I request a specific batch report?",
        answer:
          "Contact our team with the product name and batch number to inquire about the available laboratory documentation.",
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group/faq border-b border-primary/10 transition-colors duration-300 last:border-b-0">
      <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-5 py-5 text-left marker:content-none focus-visible:outline-2 focus-visible:outline-secondary [&::-webkit-details-marker]:hidden">
        <span className="font-heading text-[15px] font-semibold leading-snug tracking-[-0.015em] text-primary transition-colors duration-300 group-hover/faq:text-secondary-dark group-open/faq:text-secondary-dark sm:text-lg">
          {question}
        </span>

        <Plus
          size={23}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0 text-primary transition-all duration-300 group-open/faq:rotate-45 group-open/faq:text-secondary-dark motion-reduce:transition-none"
        />
      </summary>

      {/* Expanded Answer */}
      <div className="pb-6 pr-5 sm:pr-10">
        <div className="border-l-2 border-secondary pl-4 sm:pl-5">
          <p className="font-sans text-sm leading-[1.85] text-muted sm:text-[15px]">
            {answer}
          </p>
        </div>
      </div>
    </details>
  );
}

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-surface">
      <PageHero
        breadcrumb="FAQs"
        title="Common"
        highlight="Questions."
        description="Find answers about products, orders, and research."
      />

      <section
        aria-label="Frequently asked questions"
        className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-10">
          {/* Category Navigation */}
          <aside className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-secondary/25 bg-linear-to-br from-primary-dark via-primary to-primary-light p-4 lg:sticky lg:top-[calc(var(--header-offset,96px)+20px)] lg:p-5">
            {/* Golden Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,var(--color-secondary)_0%,transparent_65%)] opacity-15"
            />

            <h2 className="mb-4 border-b border-secondary/25 px-1 pb-4 font-heading text-lg font-bold text-white">
              Explore Topics
            </h2>

            <nav
              aria-label="FAQ topics"
              className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1"
            >
              {groups.map(({ id, title, icon: Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3 transition-all duration-300 hover:border-secondary/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-secondary"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-secondary/20 bg-secondary/10 text-secondary-light transition-colors duration-300 group-hover:bg-secondary/20">
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>

                  <span className="min-w-0 flex-1 font-sans text-sm font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-secondary-light">
                    {title}
                  </span>

                  <ChevronRight
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-secondary-light/70 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 sm:hidden lg:block"
                  />
                </a>
              ))}
            </nav>
          </aside>

          {/* FAQ Content */}
          <div className="min-w-0 space-y-8 sm:space-y-10">
            {groups.map(({ id, title, icon: Icon, items }) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="scroll-mt-[calc(var(--header-offset,96px)+24px)]"
              >
                {/* Category Heading */}
                <header className="mb-4 flex items-center gap-3 border-b border-primary/10 pb-4 sm:gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light text-secondary-light shadow-sm sm:size-12">
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <h2
                    id={`${id}-heading`}
                    className="font-heading text-xl font-bold tracking-[-0.025em] text-primary sm:text-2xl"
                  >
                    {title}
                  </h2>
                </header>

                {/* Questions */}
                <div className="space-y-2.5 sm:space-y-3">
                  {items.map((item) => (
                    <FAQItem
                      key={item.question}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </section>
            ))}

            {/* Support Panel */}
            <div className="relative isolate overflow-hidden rounded-2xl border border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light p-5 sm:p-7">
              {/* Ambient Gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_right,var(--color-secondary)_0%,transparent_60%)] opacity-20"
              />

              {/* Decorative Icon */}
              <MessageCircle
                size={170}
                strokeWidth={0.6}
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-16 -z-10 -rotate-12 text-secondary-light/10"
              />

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary-light sm:size-14">
                    <MessageCircle size={25} strokeWidth={1.6} />
                  </span>

                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                      Still Have Questions?
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                      Get in touch with our team.
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="btn-primary group self-start ring-1 ring-secondary/60 sm:self-auto"
                >
                  Contact Us
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
