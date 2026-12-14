"use client";

import { useEffect, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowRight } from "lucide-react";

import Script from "next/script";

type HeroFeature = {
  title: string;
  description: string;
  icon: string;
};

type HomeHeroProps = {
  heroFeatures: HeroFeature[];
  children: ReactNode;
};

let aosInitialized = false;

export default function HomeHero({ children }: HomeHeroProps) {
  useEffect(() => {
    if (!aosInitialized) {
      AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        offset: 0,
        mirror: false,
      });

      aosInitialized = true;
    }

    const frame = requestAnimationFrame(() => {
      AOS.refreshHard();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex w-full items-center overflow-hidden bg-background lg:min-h-[calc(100svh-var(--header-offset,114px))]"
    >
      {/* Right Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[32%] overflow-hidden bg-linear-to-br from-primary-light via-primary to-primary-dark lg:block"
      >
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="relative aspect-square w-full max-w-150 opacity-[0.07]">
            <Image
              src="/assets-e/logo-overlay.png"
              alt=""
              fill
              sizes="32vw"
              className="object-cover brightness-0 invert"
            />
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center px-5 sm:px-0 lg:grid-cols-[48%_52%]">
        <Script
          src="https://cdn.lordicon.com/lordicon.js"
          strategy="lazyOnload"
        />

        {/* Hero Content */}
        <div className="relative z-10 py-10 text-center lg:py-8 lg:text-left">
          {/* Testing Badge */}
          <div data-aos="fade-up" data-aos-delay="50">
            <Link
              href="/coa"
              className="group mb-5 inline-flex items-center gap-3 rounded-xl border border-secondary/30 bg-linear-to-br from-white via-accent-light to-accent px-4 py-2.5 shadow-[0_4px_18px_rgba(221,165,32,0.08)] transition-all duration-300 hover:border-secondary hover:shadow-[0_4px_20px_rgba(221,165,32,0.15)] sm:gap-4"
            >
              <span className="bg-linear-to-br from-secondary-dark via-secondary to-secondary-dark bg-clip-text font-heading text-4xl font-extrabold leading-none tracking-tight text-transparent sm:text-5xl">
                5X
              </span>

              <span className="h-10 w-px bg-secondary/30" />

              <span className="text-left">
                <span className="block font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-primary sm:text-sm">
                  Quality Testing
                </span>

                <span className="mt-1 block text-sm font-medium text-muted">
                  For every batch
                </span>
              </span>
            </Link>
          </div>

          {/* Heading */}
          <h1
            id="hero-heading"
            data-aos="fade-up"
            data-aos-delay="150"
            className="font-heading text-[clamp(1.7rem,7.5vw,3.5rem)] leading-[1.15] font-extrabold tracking-[-0.045em] text-primary lg:text-[clamp(2.25rem,3.8vw,4rem)]"
          >
            <span className="block whitespace-nowrap">Defined by Science.</span>

            <span className="block whitespace-nowrap bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
              Driven by Precision.
            </span>
          </h1>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="250"
            className="mx-auto mt-5 max-w-[480px] text-md leading-relaxed md:text-xl lg:mx-0"
          >
            Premium research peptides with a commitment to quality,
            transparency, and scientific discovery.
          </p>

          {/* Actions */}
          <div
            data-aos="fade-up"
            data-aos-delay="350"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start"
          >
            <Link href="/shop" className="btn-primary">
              Explore Peptides
            </Link>

            <Link
              href="/coa"
              className="group inline-flex items-center gap-2 font-heading text-sm font-bold text-primary transition-colors duration-300 hover:text-secondary-dark"
            >
              Lab Results
              <ArrowRight
                size={18}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Trust Highlights */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="mx-auto mt-7 hidden w-full max-w-[580px] grid-cols-3 gap-3 md:grid lg:mx-0 lg:mt-9"
          >
            {[
              {
                title: "≥99%",
                description: "Verified purity",
                icon: "/icons/content.json",
              },
              {
                title: "Same-Day",
                description: "Shipping",
                icon: "/icons/truck.json",
              },
              {
                title: "USA",
                description: "Lab tested",
                icon: "/icons/verified.json",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-secondary/25 bg-linear-to-br from-accent-light via-white to-accent/70 px-3 py-3.5 transition-all duration-500 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_6px_25px_rgba(221,165,32,0.12)] motion-reduce:transform-none"
              >
                {/* Animated Lordicon */}
                <div className="relative flex size-14 shrink-0 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-1 rounded-full bg-secondary/15 blur-xl transition-all duration-500 group-hover:bg-secondary/35"
                  />

                  <lord-icon
                    src={item.icon}
                    trigger="loop"
                    delay="2000"
                    colors="primary:#021c30,secondary:#dda520"
                    aria-hidden="true"
                    className="relative size-13 transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                  />
                </div>

                {/* Trust Content */}
                <div className="min-w-0 text-left">
                  <strong className="block font-heading text-base font-extrabold leading-tight tracking-tight whitespace-nowrap text-primary">
                    {item.title}
                  </strong>

                  <span className="mt-1 block text-xs font-medium leading-tight text-muted">
                    {item.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Composition — Unchanged */}
        <div className="relative flex h-full w-full items-center justify-center py-4 lg:py-8">
          <div className="relative mx-auto w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[640px]">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
