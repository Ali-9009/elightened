"use client";

import { useState, useId } from "react";
import Link from "next/link";
import { Plus, ArrowUpRight, Headset } from "lucide-react";

const faqs = [
  {
    question: "What are Elightened research compounds used for?",
    answer:
      "Our compounds are supplied exclusively for laboratory research and scientific investigations. They are not intended for human or animal consumption, medical treatment, or therapeutic use.",
  },
  {
    question: "Where can I find laboratory testing reports?",
    answer: (
      <>
        Explore our{" "}
        <Link
          href="/coa"
          className="font-semibold text-secondary-dark hover:underline"
        >
          Certificate of Analysis library
        </Link>{" "}
        to access available laboratory documentation and batch-specific testing
        reports.
      </>
    ),
  },
  {
    question: "Do you offer savings on bulk orders?",
    answer:
      "Yes. Save 5% on 2–4 vials, 9% on 5–9 vials, and 15% on orders of 10 or more vials. Explore the available bundle options on individual product pages.",
  },
  {
    question: "How can I track my shipment?",
    answer:
      "Tracking information is provided when available after your order has been dispatched. Delivery times depend on your location and selected shipping service.",
  },
  {
    question: "How should research compounds be stored?",
    answer:
      "Storage requirements vary by compound. Always refer to the corresponding product documentation for appropriate laboratory storage and handling conditions.",
  },
  {
    question: "What if there is an issue with my order?",
    answer: (
      <>
        Please{" "}
        <Link
          href="/contact"
          className="font-semibold text-secondary-dark hover:underline"
        >
          contact our support team
        </Link>{" "}
        with your order number and relevant product details. Our team will
        review your concern and assist you in accordance with our store
        policies.
      </>
    ),
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;

  return (
    <article
      className={`group relative border-b transition-colors duration-300 ${isOpen ? "border-secondary/50" : "border-border hover:border-secondary/40"}`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-dark sm:py-5"
        >
          <span
            className={`min-w-0 flex-1 font-heading text-sm font-bold leading-snug tracking-tight transition-colors duration-300 sm:text-lg ${isOpen ? "text-secondary-dark" : "text-primary group-hover:text-secondary-dark"}`}
          >
            {faq.question}
          </span>

          <span
            aria-hidden="true"
            className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:size-9 ${isOpen ? "border-secondary bg-linear-to-br from-secondary-light to-secondary text-primary" : "border-primary/15 text-primary group-hover:border-secondary group-hover:bg-accent-light"}`}
          >
            <Plus
              size={18}
              strokeWidth={1.6}
              className={`transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : "rotate-0"}`}
            />
          </span>
        </button>
      </h3>

      {/* Animated Answer */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mb-5 border-l-2 border-secondary/60 pl-4 pr-3 sm:mb-6 sm:pl-5 sm:pr-10">
            <p className="font-sans text-[13px] leading-[1.85] text-muted sm:text-[15px]">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="relative isolate w-full overflow-hidden bg-linear-to-br from-white via-accent-light/40 to-white px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[38%_minmax(0,1fr)] lg:gap-16">
        {/* Left Content */}
        <div className="min-w-0">
          <header data-aos="fade-up">
            <h2 id="faq-heading" className="section-heading">
              A Little Clarity.
              <span className="block bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
                A Lot of Confidence.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-md leading-relaxed text-gray-600 sm:text-xl">
              Everything you need to know before your next research order.
            </p>
          </header>

          {/* Support Panel */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="group relative isolate mt-7 overflow-hidden rounded-2xl bg-linear-to-br from-primary-light via-primary to-primary-dark p-5 sm:mt-8 sm:p-6"
          >
            {/* Subtle Gold Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(248,223,121,0.15),transparent_65%)]"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-white">
                  Let's Talk.
                </h3>

                <p className="mt-2 max-w-[250px] text-sm leading-relaxed text-white/70">
                  Have a specific question? Connect with our support team.
                </p>
              </div>

              <Headset
                strokeWidth={1.3}
                className="size-10 shrink-0 text-secondary-light transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </div>

            <Link
              href="/contact"
              className="group/contact mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4 text-sm font-semibold text-secondary-light transition-colors duration-300 hover:text-white"
            >
              Contact Our Team
              <ArrowUpRight
                size={19}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="min-w-0 border-t border-border">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              data-aos="fade-up"
              data-aos-delay={index * 60}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
