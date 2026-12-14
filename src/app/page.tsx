import Image from "next/image";
import Link from "next/link";

import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import Hero from "@/components/Hero";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductVerification from "@/components/ProductVerification";
import LaboratoryTransparency from "@/components/LaboratoryTransparency";
import BenefitsMarquee from "@/components/BenefitsMarquee";
import HomeHero from "@/components/HomeHero";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  FileCheck2,
} from "lucide-react";

const heroFeatures = [
  {
    title: "≥99% Purity",
    description: "Verified quality",
    icon: "/icons/content.json",
  },
  {
    title: "US Lab Tested",
    description: "Independent COAs",
    icon: "/icons/verified.json",
  },
  {
    title: "Fast Shipping",
    description: "Nationwide delivery",
    icon: "/icons/truck.json",
  },
  {
    title: "24/7 Support",
    description: "Dedicated assistance",
    icon: "/icons/support.json",
  },
];

export default function HomePage() {
  return (
    <main>
      <HomeHero heroFeatures={heroFeatures}>
        <Hero />
      </HomeHero>

      <BenefitsMarquee />

      <ProductGrid />

      <WhyChooseUs />

      <section
        aria-labelledby="research-banner-heading"
        className="relative w-full overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
      >
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Left — Research Content */}
          <div className="min-w-0">
            {/* Heading */}
            <h2
              id="research-banner-heading"
              data-aos="fade-up"
              className="section-heading"
            >
              Research with
              <span className="block bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
                Confidence.
              </span>
            </h2>

            {/* Description */}
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-4 max-w-lg font-sans text-sm leading-[1.8] text-muted md:text-lg"
            >
              Discover research compounds backed by a commitment to precision,
              analytical quality, and accessible laboratory documentation.
            </p>

            {/* Verification Highlights */}
            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="mt-6 divide-y divide-secondary/15 border-y border-secondary/15"
            >
              {[
                {
                  icon: ShieldCheck,
                  title: "Quality Without Compromise",
                  description: "A commitment to consistent research standards.",
                },
                {
                  icon: FlaskConical,
                  title: "Research-Focused Compounds",
                  description: "Exclusively for laboratory applications.",
                },
                {
                  icon: FileCheck2,
                  title: "Transparent Batch Documentation",
                  description:
                    "Access available certificates and testing records.",
                },
              ].map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="group flex items-center gap-4 py-3.5"
                >
                  <div className="relative flex size-11 shrink-0 items-center justify-center rounded-xl border border-secondary/20 bg-linear-to-br from-white via-accent-light to-accent transition-all duration-300 group-hover:border-secondary group-hover:shadow-[0_4px_15px_rgba(221,165,32,0.15)] sm:size-13">
                    <Icon
                      strokeWidth={1.5}
                      className="size-6 text-secondary-dark transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-heading text-sm font-bold tracking-tight text-primary sm:text-base">
                      {title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div
              data-aos="fade-up"
              data-aos-delay="250"
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <Link href="/shop" className="btn-primary group">
                Explore Collection
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                href="/coa"
                className="group inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors duration-300 hover:text-secondary-dark"
              >
                Lab Reports
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          {/* Right — Product Image */}
          <figure
            data-aos="fade-up"
            data-aos-delay="150"
            className="group relative isolate aspect-[5/4] w-full overflow-hidden rounded-3xl border border-secondary/20 bg-linear-to-br from-accent-light via-white to-accent shadow-[0_8px_35px_rgba(2,28,48,0.06)] lg:aspect-square"
          >
            <Image
              src="/assets-e/home-img.png"
              alt="Elightened Amino Research product collection"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-right transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.04]"
            />
          </figure>
        </div>
      </section>

      <CardSlider />

      <HowItWork />

      <ProductVerification />

      <USShippingCoverage />

      <LaboratoryTransparency />

      <Faqs />

      <CTASection />
    </main>
  );
}
