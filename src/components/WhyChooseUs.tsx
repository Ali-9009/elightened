"use client";

import Script from "next/script";

const features = [
  {
    title: "≥99% Purity",
    description:
      "Verified purity through analytical testing and strict quality standards.",
    icon: "/icons/content.json",
  },
  {
    title: "5X Quality Testing",
    description:
      "Five rounds of testing for every batch to maintain consistent quality.",
    icon: "/icons/network.json",
  },
  {
    title: "24/7 Support",
    description:
      "Dedicated assistance with product inquiries and order-related questions.",
    icon: "/icons/support.json",
  },
  {
    title: "US Lab Verified",
    description:
      "Independent laboratory testing with transparent batch-specific COAs.",
    icon: "/icons/verified.json",
  },
  {
    title: "Secure Delivery",
    description:
      "Protective packaging with reliable delivery across the United States.",
    icon: "/icons/world.json",
  },
  {
    title: "Same-Day Dispatch",
    description:
      "Prompt processing and dependable shipping for all eligible orders.",
    icon: "/icons/truck.json",
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      className="h-full min-w-0"
    >
      <article className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-secondary/25 bg-linear-to-br from-white via-white to-accent-light p-4 shadow-[0_3px_18px_rgba(2,28,48,0.035)] transition-all duration-300 hover:border-secondary/70 hover:shadow-[0_8px_28px_rgba(221,165,32,0.1)] sm:p-5 lg:p-6 motion-safe:hover:-translate-y-1">
        {/* Animated Lordicon */}
        <div className="relative mb-3 flex size-14 shrink-0 items-center justify-center rounded-xl border border-secondary/20 bg-linear-to-br from-accent-light via-accent to-secondary-light/30 transition-colors duration-300 group-hover:border-secondary/50 sm:mb-4 sm:size-16">
          <lord-icon
            src={feature.icon}
            trigger="loop"
            delay="2500"
            colors="primary:#021c30,secondary:#dda520"
            aria-hidden="true"
            className="size-10 transition-transform duration-500 motion-safe:group-hover:scale-110 sm:size-12"
          />
        </div>

        {/* Feature Content */}
        <h3 className="font-heading text-[15px] leading-snug font-extrabold tracking-tight text-primary sm:text-lg lg:text-xl">
          {feature.title}
        </h3>

        <p className="mt-2 font-sans text-xs leading-[1.75] text-muted sm:text-sm lg:text-[15px]">
          {feature.description}
        </p>

        {/* Bottom Gold Accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-secondary-dark via-secondary-light to-secondary transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
        />
      </article>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,transparent_0%,#fffbef_6%,#fff7df_20%,#fff7df_80%,#fffbef_94%,transparent_100%)] px-4 py-6 sm:px-6 lg:px-8"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <h2
            id="why-title"
            data-aos="fade-up"
            className="section-heading text-primary"
          >
            The Elightened{" "}
            <span className="bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
              Difference.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl font-sans text-base leading-relaxed text-muted md:text-xl"
          >
            Precision in every detail. Excellence in every batch.
          </p>
        </header>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
