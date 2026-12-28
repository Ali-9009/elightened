"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowRight, MapPinCheck, Snowflake } from "lucide-react";
import { CART_SETTINGS, formatCartMoney } from "@/context/CartContext";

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

// Stable positions and negative delays keep the rain in progress on first paint.
const rainSpeed = 0.5;
const goldRain = Array.from({ length: 80 }, (_, index) => {
  const kind = index % 10 === 0 ? "snow" : index % 7 === 0 ? "glint" : "dust";

  const baseDuration = (kind === "snow" ? 12 : 8) + ((index * 23) % 51) / 10;

  const duration = baseDuration / rainSpeed;

  return {
    kind,
    style: {
      left: `${((index * 617) % 1060) / 10 - 2}%`,
      animationDuration: `${duration}s`,
      animationDelay: `-${(duration * ((index * 43 + 7) % 97)) / 97}s`,
    },
  };
});

function GoldenRain() {
  return (
    <div aria-hidden="true" className="home-gold-rain">
      {goldRain.map(({ kind, style }, index) => (
        <span key={index} data-kind={kind} style={style}>
          {kind === "snow" && (
            <Snowflake size={16 + ((index / 10) % 3) * 4} strokeWidth={1.65} />
          )}
        </span>
      ))}

      <style>{`
        /* Light Golden Background */

.home-gold-rain {
  --gold: var(--color-secondary, #dda520);
  --honey: var(--color-secondary-light, #f8df79);

  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
  container-type: size;

  background:
    radial-gradient(
      ellipse 55% 75% at 25% 45%,
      rgba(248, 223, 121, 0.07),
      transparent 85%
    ),
    radial-gradient(
      ellipse 50% 80% at 50% 55%,
      rgba(255, 218, 115, 0.06),
      transparent 90%
    ),
    radial-gradient(
      ellipse 60% 65% at 85% 100%,
      rgba(255, 211, 101, 0.12),
      transparent 90%
    ),
    radial-gradient(
      ellipse 55% 70% at 75% 0%,
      rgba(255, 223, 128, 0.1),
      transparent 85%
    ),
    linear-gradient(
      120deg,
      #fffdf7 0%,
      #fffdf8 35%,
      #fffcf5 65%,
      #fffcf3 100%
    );
}

        /* Golden Particles */

        .home-gold-rain > span {
          --strength: 0.52;

          position: absolute;
          top: -32px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--gold);

          box-shadow:
            0 0 4px rgba(248, 223, 121, 0.45),
            0 0 7px rgba(221, 165, 32, 0.18);

          opacity: 0;
          animation: home-gold-fall linear infinite;
        }

        /* Soft Golden Snowflakes */

        .home-gold-rain > [data-kind="snow"] {
          --strength: 0.38;

          width: auto;
          height: auto;
          color: var(--gold);
          background: none;
          box-shadow: none;
        }

        .home-gold-rain > [data-kind="snow"] svg {
          display: block;
          filter: drop-shadow(0 0 3px rgba(248, 223, 121, 0.3));
          animation: home-gold-spin 36s linear infinite;
          animation-delay: inherit;
        }

        @keyframes home-gold-spin {
          to {
            transform: rotate(360deg);
          }
        }

        /* Small Golden Dust */

        .home-gold-rain > [data-kind="dust"]:nth-child(even) {
          --strength: 0.4;

          width: 3px;
          height: 3px;
        }

        /* Remove Falling Trails */

        .home-gold-rain > [data-kind="trail"] {
          display: none;
        }

        /* Soft Twinkling Stars */

        .home-gold-rain > [data-kind="glint"] {
          --strength: 0.48;
        }

        .home-gold-rain > [data-kind="glint"]::before {
          content: "";
          position: absolute;
          inset: -6px;

          background: radial-gradient(
            white 4%,
            var(--gold) 35%,
            var(--honey)
          );

          clip-path: polygon(
            50% 0,
            60% 40%,
            100% 50%,
            60% 60%,
            50% 100%,
            40% 60%,
            0 50%,
            40% 40%
          );

          animation: home-gold-twinkle 5.6s ease-in-out infinite;
          animation-delay: inherit;
        }

        /* Falling Animation */

        @keyframes home-gold-fall {
          0% {
            transform: translate3d(3cqh, 0, 0) rotate(4deg);
            opacity: 0;
          }

          12%,
          88% {
            opacity: var(--strength);
          }

          100% {
            transform: translate3d(
              -4cqh,
              calc(100cqh + 64px),
              0
            ) rotate(4deg);

            opacity: 0;
          }
        }

        /* Twinkle Animation */

        @keyframes home-gold-twinkle {
          0%,
          65%,
          100% {
            transform: scale(0.25);
            opacity: 0;
          }

          82% {
            transform: scale(1);
            opacity: 0.85;
          }
        }

        /* Soft Glow Behind Hero Content */

       .home-gold-rain::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;

  background: radial-gradient(
    ellipse 55% 65% at 35% 55%,
    rgba(255, 225, 140, 0.12),
    transparent 90%
  );
}

        /* Tablet */

        @media (max-width: 1023px) {
          .home-gold-rain::after {
            background: radial-gradient(
              ellipse 65% 35% at 50% 23%,
              rgba(255, 247, 218, 0.25),
              transparent 85%
            );
          }
        }

        /* Mobile */

        @media (max-width: 767px) {
          .home-gold-rain > span:nth-child(n + 36) {
            display: none;
          }

          .home-gold-rain > [data-kind="snow"] {
            --strength: 0.3;
          }

          .home-gold-rain > [data-kind="dust"] {
            --strength: 0.38;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .home-gold-rain > span {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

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
      <GoldenRain />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center px-5 sm:px-0 lg:grid-cols-[48%_52%]">
        <Script
          src="https://cdn.lordicon.com/lordicon.js"
          strategy="lazyOnload"
        />

        {/* Hero Content */}
        <div className="relative isolate z-10 py-10 text-center lg:py-8 lg:text-left">
          {/* Soft Golden Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[20%] -inset-y-[10%] -z-10"
            style={{
              background: `
        radial-gradient(
          ellipse at 45% 42%,
          rgba(248, 223, 121, 0.18) 0%,
          rgba(221, 165, 32, 0.06) 40%,
          transparent 72%
        )
      `,
            }}
          />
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
                  Testing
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
            className="font-heading text-[clamp(1.8rem,8.2vw,3.5rem)] leading-[1.05] font-extrabold tracking-[-0.045em] text-primary lg:text-[clamp(2.25rem,3.8vw,4rem)]"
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
            className="mx-auto mt-3 max-w-[480px] text-base leading-[1.5] md:text-xl lg:mx-0"
          >
            Premium research peptides with a commitment to quality,
            transparency, and scientific discovery.
          </p>

          {/* Actions */}
          <div
            data-aos="fade-up"
            data-aos-delay="350"
            className="mt-7 flex w-full flex-nowrap items-center justify-center gap-2.5 sm:gap-4 lg:justify-start"
          >
            {/* Primary Button */}
            <Link
              href="/shop"
              className="btn-primary max-sm:h-11! max-sm:px-4! max-sm:text-xs!"
            >
              Explore Peptides
            </Link>

            {/* Secondary Button */}
            <Link
              href="/coa"
              className="group inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-secondary bg-white/70 px-4 font-heading text-xs font-bold whitespace-nowrap text-primary transition-all duration-300 hover:bg-secondary-light/30 hover:shadow-[0_5px_18px_rgba(221,165,32,0.15)] active:scale-95 sm:h-13 sm:gap-2 sm:px-7 sm:text-sm lg:text-base"
            >
              Lab Results
              <ArrowRight
                strokeWidth={1.8}
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:size-[18px]"
              />
            </Link>
          </div>

          {/* Shipping details */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="mx-auto mt-7 hidden w-full max-w-[470px] md:block lg:mx-0 lg:mt-8"
          >
            <div className="group relative isolate flex items-stretch overflow-hidden rounded-xl border border-secondary/50 bg-linear-to-br from-primary-light via-primary to-primary-dark shadow-[0_5px_20px_rgba(2,28,48,0.12)]">
              {/* Golden Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,var(--color-secondary)_0%,transparent_65%)] opacity-15"
              />

              {/* Shipping Content */}
              <div className="flex min-w-0 flex-1 items-center gap-3.5 px-4 py-3.5">
                {/* Animated Truck */}
                <div className="relative flex size-12 shrink-0 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-1 rounded-full bg-secondary/20 blur-lg"
                  />

                  <lord-icon
                    src="/icons/truck.json"
                    trigger="loop"
                    delay="2500"
                    colors="primary:#ffffff,secondary:#f8df79"
                    aria-hidden="true"
                    className="relative size-12"
                  />
                </div>

                {/* Shipping Details */}
                <div className="min-w-0 text-left">
                  <h3 className="font-heading text-base font-extrabold tracking-tight text-white">
                    Free US Shipping
                  </h3>

                  <p className="mt-1 flex items-center gap-2 font-sans text-xs font-medium text-white/75">
                    Same-day dispatch
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-secondary-light"
                    />
                    Tracked
                  </p>
                </div>
              </div>

              {/* Ticket Divider */}
              <div
                aria-hidden="true"
                className="relative flex w-4 shrink-0 items-center justify-center"
              >
                <span className="absolute -top-2 size-4 rounded-full bg-accent-light" />

                <span className="h-[65%] border-l border-dashed border-secondary-light/50" />

                <span className="absolute -bottom-2 size-4 rounded-full bg-accent-light" />
              </div>

              {/* Shipping Threshold */}
              <div className="relative flex min-w-[125px] shrink-0 flex-col items-center justify-center overflow-hidden px-4 py-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-l from-secondary/15 to-transparent"
                />

                <span className="relative font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                  Orders Over
                </span>

                <strong className="relative mt-1 bg-linear-to-r from-secondary via-secondary-light to-secondary bg-clip-text font-heading text-[26px] leading-none font-extrabold tracking-[-0.04em] text-transparent">
                  {formatCartMoney(CART_SETTINGS.freeShippingThreshold).replace(
                    /\.00$/,
                    ""
                  )}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Product Composition */}
        <div className="relative flex h-full w-full items-center justify-center py-4 lg:py-8">
          <div className="relative mx-auto w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[640px]">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
