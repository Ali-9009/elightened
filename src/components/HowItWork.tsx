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
        <ol
          ref={journeyRef}
          className="relative mt-8 grid grid-cols-2 items-stretch gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-5 lg:gap-5"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <li
                key={step.title}
                className={`journey-card group relative flex min-w-0 ${isLast ? "col-span-2 mx-auto w-full max-w-[50%] lg:col-span-1 lg:max-w-none" : ""}`}
              >
                {/* Main Card */}
                <article className="relative isolate flex h-full w-full flex-col items-center overflow-hidden rounded-2xl border border-secondary/20 bg-white px-3 py-5 text-center transition-all duration-500 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_10px_35px_rgba(184,129,18,0.10)] sm:px-5 sm:py-7 motion-reduce:transform-none">
                  {/* Soft Gradient Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-accent via-white to-white opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Icon Composition */}
                  <div className="relative flex size-[68px] shrink-0 items-center justify-center sm:size-[84px]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-secondary/20 transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                    />

                    <div className="relative flex size-[54px] items-center justify-center rounded-full bg-linear-to-br from-accent-light via-accent to-secondary-light/50 transition-all duration-500 group-hover:shadow-[0_0_25px_rgba(221,165,32,0.20)] sm:size-[68px]">
                      <Icon
                        strokeWidth={1.45}
                        aria-hidden="true"
                        className="size-7 text-primary transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110 sm:size-8 motion-reduce:transform-none"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mt-4 font-heading text-[15px] font-bold leading-snug tracking-tight text-primary sm:mt-5 sm:text-lg">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm sm:leading-[1.7]">
                    {step.description}
                  </p>

                  {/* Gold Accent */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[35%] bottom-0 h-0.5 origin-center scale-x-0 bg-linear-to-r from-secondary-dark via-secondary-light to-secondary transition-transform duration-500 group-hover:scale-x-100"
                  />
                </article>

                {/* Journey Connector */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="journey-connector pointer-events-none absolute top-1/2 -right-[20px] z-20 hidden size-5 -translate-y-1/2 items-center justify-center lg:flex"
                  >
                    <ChevronRight
                      size={18}
                      strokeWidth={1.5}
                      className="text-secondary-dark"
                    />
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
