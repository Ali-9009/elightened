"use client";

import Script from "next/script";
import type { PointerEvent } from "react";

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
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      className="h-full min-w-0"
    >
      <article
        onPointerMove={handlePointerMove}
        className="Elightened-feature-card group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/12 p-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-secondary/70 hover:shadow-[0_10px_40px_rgba(0,0,0,0.15)] sm:p-6 lg:p-7 motion-reduce:transform-none"
      >
        {/* Interactive Golden Spotlight */}
        <div
          aria-hidden="true"
          className="feature-spotlight pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Animated Icon */}
        <div className="relative mb-4 flex w-fit items-center justify-center sm:mb-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-125 rounded-full bg-secondary/20 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-secondary/35"
          />

          <lord-icon
            src={feature.icon}
            trigger="loop"
            delay="2500"
            colors="primary:#f8df79,secondary:#dda520"
            aria-hidden="true"
            className="relative size-12 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 sm:size-16 motion-reduce:transform-none"
          />
        </div>

        {/* Content */}
        <div className="relative flex flex-1 flex-col">
          <h3 className="font-heading text-base font-bold leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-secondary-light sm:text-xl lg:text-[23px]">
            {feature.title}
          </h3>

          <p className="mt-2 font-sans text-xs leading-[1.7] text-white/70 sm:mt-3 sm:text-sm lg:text-[15px]">
            {feature.description}
          </p>
        </div>

        {/* Metallic Bottom Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-linear-to-r from-transparent via-secondary-light/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
      className="Elightened-features relative isolate overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      {/* Ambient Golden Lighting */}
      <div
        aria-hidden="true"
        className="features-ambient pointer-events-none absolute inset-0 -z-10"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <h2
            id="why-title"
            data-aos="fade-up"
            className="section-heading text-white"
          >
            The Elightened{" "}
            <span className="bg-linear-to-r from-secondary via-secondary-light to-secondary bg-clip-text text-transparent">
              Difference.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed text-white md:text-xl"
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

      <style jsx global>{`
        .Elightened-features {
          background: linear-gradient(
            125deg,
            #011321 0%,
            #08283e 28%,
            #19465e 50%,
            #0b3047 72%,
            #021c30 100%
          );

          background-size: 180% 180%;
          animation: Elightened-gradient 18s ease-in-out infinite;
        }

        .features-ambient {
          background:
            radial-gradient(
              ellipse at 5% 0%,
              rgba(221, 165, 32, 0.14),
              transparent 40%
            ),
            radial-gradient(
              ellipse at 95% 100%,
              rgba(248, 223, 121, 0.1),
              transparent 45%
            );
        }

        .Elightened-feature-card {
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(255, 255, 255, 0.035) 50%,
            rgba(1, 19, 33, 0.2) 100%
          );
        }

        .feature-spotlight {
          background: radial-gradient(
            280px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(248, 223, 121, 0.14),
            rgba(221, 165, 32, 0.04) 45%,
            transparent 75%
          );
        }

        @keyframes Elightened-gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }

          50% {
            background-position: 100% 50%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .Elightened-features {
            animation: none;
          }

          .Elightened-feature-card,
          .feature-spotlight {
            transition: none;
          }

          .Elightened-feature-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
