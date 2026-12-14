"use client";

import Marquee from "react-fast-marquee";
import {
  ShieldCheck,
  FlaskConical,
  Truck,
  Microscope,
  PackageCheck,
  Globe,
  Headset,
} from "lucide-react";

const benefits = [
  { title: "≥99% Verified Purity", icon: ShieldCheck },
  { title: "5X Batch Testing", icon: FlaskConical },
  { title: "Same-Day Dispatch", icon: Truck },
  { title: "Independent US Lab Testing", icon: Microscope },
  { title: "Secure Packaging", icon: PackageCheck },
  { title: "Nationwide Shipping", icon: Globe },
  { title: "24/7 Customer Support", icon: Headset },
];

export default function BenefitsMarquee() {
  return (
    <section
      aria-label="Customer benefits"
      className="benefits-strip relative isolate w-full overflow-hidden py-2.5"
    >
      {/* Animated Background Lighting */}
      <div
        aria-hidden="true"
        className="benefits-glow pointer-events-none absolute inset-0 -z-10"
      />

      {/* Marquee */}
      <div className="benefits-mask relative">
        <Marquee
          speed={35}
          direction="left"
          pauseOnHover
          autoFill
          gradient={false}
        >
          {benefits.map(({ title, icon: Icon }) => (
            <div
              key={title}
              className="group flex shrink-0 items-center gap-3 px-7 sm:px-10"
            >
              <Icon
                size={23}
                strokeWidth={1.65}
                aria-hidden="true"
                className="shrink-0 text-secondary-light drop-shadow-[0_0_6px_rgba(248,223,121,0.2)] transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(248,223,121,0.6)]"
              />

              <span className="font-heading text-[13px] font-semibold tracking-wide whitespace-nowrap text-white transition-colors duration-300 group-hover:text-secondary-light sm:text-sm">
                {title}
              </span>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Fine Metallic Edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-secondary/70 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-secondary/40 to-transparent"
      />

      <style jsx>{`
        .benefits-strip {
          background: linear-gradient(
            110deg,
            var(--color-primary-dark) 0%,
            var(--color-primary) 20%,
            #204b65 48%,
            var(--color-primary-light) 65%,
            var(--color-primary-dark) 100%
          );

          background-size: 200% 100%;
          animation: benefits-gradient 12s ease-in-out infinite;
        }

        .benefits-glow {
          background: linear-gradient(
            115deg,
            transparent 30%,
            rgba(221, 165, 32, 0.04) 40%,
            rgba(248, 223, 121, 0.15) 50%,
            rgba(221, 165, 32, 0.04) 60%,
            transparent 70%
          );

          transform: translateX(-100%);
          animation: benefits-light 9s ease-in-out infinite;
        }

        .benefits-mask {
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 7%,
            black 93%,
            transparent 100%
          );
        }

        @keyframes benefits-gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }

          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes benefits-light {
          0% {
            transform: translateX(-100%);
          }

          70%,
          100% {
            transform: translateX(100%);
          }
        }

        @media (max-width: 640px) {
          .benefits-mask {
            mask-image: linear-gradient(
              to right,
              transparent,
              black 5%,
              black 95%,
              transparent
            );
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .benefits-strip,
          .benefits-glow {
            animation: none;
          }

          .benefits-glow {
            display: none;
          }

          .benefits-mask :global(.rfm-marquee) {
            animation-play-state: paused !important;
          }
        }
      `}</style>
    </section>
  );
}
