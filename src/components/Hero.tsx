"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <figure
      aria-hidden="true"
      className="pointer-events-none relative mx-auto aspect-[595/470] w-full select-none"
    >
      {/* Product Composition */}
      <div className="absolute inset-0 lg:-inset-[3%] xl:-inset-[5%]">
        {/* Left Vial */}
        <div className="vial vial-left absolute top-[17%] left-[6%] z-10 h-[68%] w-[27%]">
          <div className="vial-float vial-float-left relative size-full">
            <Image
              src="/prod-pngs/glp-1.png"
              alt=""
              fill
              priority
              unoptimized
              draggable={false}
              className="-rotate-[12deg] object-contain object-center drop-shadow-[0_12px_14px_rgba(2,28,48,0.15)]"
            />
          </div>
        </div>

        {/* Right Vial */}
        <div className="vial vial-right absolute top-[18%] right-[5%] z-10 h-[68%] w-[27%]">
          <div className="vial-float vial-float-right relative size-full">
            <Image
              src="/prod-pngs/epita.png"
              alt=""
              fill
              priority
              unoptimized
              draggable={false}
              className="rotate-[10deg] object-contain object-center drop-shadow-[0_12px_14px_rgba(2,28,48,0.15)]"
            />
          </div>
        </div>

        {/* Center Foreground Vial */}
        <div className="vial vial-main absolute top-[5%] left-[33%] z-30 h-[93%] w-[37%]">
          <div className="vial-float vial-float-main relative size-full">
            <Image
              src="/prod-pngs/glp-3.png"
              alt=""
              fill
              priority
              unoptimized
              draggable={false}
              className="-rotate-[5deg] object-contain object-center drop-shadow-[0_18px_22px_rgba(2,28,48,0.2)]"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Entrance Animation */

        .vial {
          animation: vial-enter 1s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }

        .vial-main {
          --enter-x: 0px;
          --enter-y: 35px;
          animation-delay: 0s;
        }

        .vial-left {
          --enter-x: -45px;
          --enter-y: 15px;
          animation-delay: 0.18s;
        }

        .vial-right {
          --enter-x: 45px;
          --enter-y: 15px;
          animation-delay: 0.3s;
        }

        @keyframes vial-enter {
          from {
            opacity: 0;
            transform: translate3d(
              var(--enter-x),
              var(--enter-y),
              0
            );
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* Gentle Floating */

        .vial-float {
          animation: vial-float 6s ease-in-out infinite;
        }

        .vial-float-main {
          --float-distance: -10px;
          animation-duration: 6s;
          animation-delay: 1s;
        }

        .vial-float-left {
          --float-distance: -8px;
          animation-duration: 6.5s;
          animation-delay: 1.5s;
        }

        .vial-float-right {
          --float-distance: -9px;
          animation-duration: 5.8s;
          animation-delay: 2s;
        }

        @keyframes vial-float {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }

          50% {
            transform: translate3d(0, var(--float-distance), 0);
          }
        }

        /* Mobile Optimization */

        @media (max-width: 640px) {
          .vial-float {
            --float-distance: -5px;
          }

          .vial {
            animation-duration: 0.8s;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .vial,
          .vial-float {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </figure>
  );
}