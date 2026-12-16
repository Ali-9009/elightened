"use client";

import { useEffect, useRef } from "react";
import {
  ShoppingBag,
  ClipboardCheck,
  PackageCheck,
  Truck,
  MapPinCheck,
  ChevronRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Place Your Order",
    description: "Select your research compounds and complete your order.",
    icon: ShoppingBag,
  },
  {
    title: "Order Confirmed",
    description: "We review your order and prepare it for processing.",
    icon: ClipboardCheck,
  },
  {
    title: "Carefully Packed",
    description: "Your products are securely packaged for safe transit.",
    icon: PackageCheck,
  },
  {
    title: "On Its Way",
    description: "Your package is dispatched through our delivery carrier.",
    icon: Truck,
  },
  {
    title: "Track & Receive",
    description: "Follow your shipment from dispatch to delivery.",
    icon: MapPinCheck,
  },
];

export default function HowItWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const stage = journeyRef.current;

        if (!stage) return;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 85%",
            once: true,
          },
        });

        timeline
          .fromTo(
            stage.querySelectorAll(".journey-card"),
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
            }
          )
          .fromTo(
            stage.querySelectorAll(".journey-connector"),
            { autoAlpha: 0, scaleX: 0 },
            {
              autoAlpha: 1,
              scaleX: 1,
              duration: 0.4,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.4"
          );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate w-full overflow-hidden bg-linear-to-b from-white via-accent-light/60 to-white px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="how-it-works-heading"
            data-aos="fade-up"
            className="section-heading"
          >
            From Order to{" "}
            <span className="bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
              Doorstep.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl text-md leading-relaxed text-gray-600 md:text-xl"
          >
            A seamless experience, every step of the way.
          </p>
        </header>

        {/* Order Journey */}
        {/* Order Journey */}
        <ol
          ref={journeyRef}
          className="relative mx-auto mt-8 grid max-w-2xl grid-cols-1 items-stretch gap-7 sm:mt-10 lg:max-w-none lg:grid-cols-5 lg:gap-5"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <li
                key={step.title}
                className="journey-card group relative flex min-w-0"
              >
                {/* Main Card */}
                <article className="relative isolate flex h-full w-full items-center gap-4 overflow-hidden rounded-2xl border border-secondary/25 bg-white p-4 text-left shadow-[0_3px_16px_rgba(2,28,48,0.035)] transition-all duration-500 hover:border-secondary hover:shadow-[0_10px_35px_rgba(184,129,18,0.10)] sm:gap-5 sm:p-5 lg:flex-col lg:gap-0 lg:px-5 lg:py-7 lg:text-center lg:hover:-translate-y-1 motion-reduce:transform-none">
                  {/* Soft Background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-accent-light via-white to-white lg:bg-linear-to-b lg:from-accent lg:opacity-0 lg:transition-opacity lg:duration-500 lg:group-hover:opacity-100"
                  />

                  {/* Icon Composition */}
                  <div className="relative flex size-[60px] shrink-0 items-center justify-center sm:size-[72px] lg:size-[84px]">
                    {/* Outer Ring */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-secondary/30 transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                    />

                    {/* Inner Icon */}
                    <div className="relative flex size-[48px] items-center justify-center rounded-full bg-linear-to-br from-accent-light via-accent to-secondary-light/50 transition-all duration-500 group-hover:shadow-[0_0_25px_rgba(221,165,32,0.20)] sm:size-[58px] lg:size-[68px]">
                      <Icon
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="size-6 text-primary transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110 sm:size-7 lg:size-8 motion-reduce:transform-none"
                      />
                    </div>

                    {/* Mobile Step Number */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-secondary-light to-secondary font-heading text-[10px] font-extrabold text-primary-dark shadow-sm lg:hidden"
                    >
                      {index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 lg:mt-5">
                    <h3 className="font-heading text-base leading-snug font-bold tracking-tight text-primary sm:text-lg">
                      {step.title}
                    </h3>

                    <p className="mt-1 text-[13px] leading-relaxed text-muted sm:text-sm lg:mt-2 lg:leading-[1.7]">
                      {step.description}
                    </p>
                  </div>

                  {/* Gold Accent */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-[25%] left-0 w-[3px] rounded-r-full bg-linear-to-b from-secondary-dark via-secondary-light to-secondary lg:inset-x-[35%] lg:inset-y-auto lg:bottom-0 lg:h-0.5 lg:w-auto lg:origin-center lg:scale-x-0 lg:bg-linear-to-r lg:transition-transform lg:duration-500 lg:group-hover:scale-x-100"
                  />
                </article>

                {/* Journey Connector */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="journey-connector pointer-events-none absolute top-full left-1/2 z-20 flex h-7 w-7 -translate-x-1/2 items-center justify-center lg:top-1/2 lg:-right-[20px] lg:left-auto lg:size-5 lg:translate-x-0 lg:-translate-y-1/2"
                  >
                    {/* Mobile Connecting Line */}
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-linear-to-b from-secondary/30 via-secondary to-secondary/30 lg:hidden" />

                    {/* Direction Arrow */}
                    <span className="relative flex size-5 items-center justify-center rounded-full border border-secondary/40 bg-white shadow-[0_2px_8px_rgba(221,165,32,0.12)] lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none">
                      <ChevronRight
                        strokeWidth={2}
                        className="size-3.5 rotate-90 text-secondary-dark lg:size-[18px] lg:rotate-0 lg:stroke-[1.5]"
                      />
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
