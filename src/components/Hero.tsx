"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <figure
      aria-hidden="true"
      className="pointer-events-none relative mx-auto aspect-[1.15/1] w-full select-none"
    >
      {/* Left Vial */}
      <div className="vial vial-left absolute top-[8%] left-[3%] z-10 h-[80%] w-[33%]">
        <div className="vial-float vial-float-left relative size-full">
          <Image
            src="/prod-pngs/glp-1.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 32vw, 210px"
            className="-rotate-[10deg] object-contain object-center drop-shadow-lg"
          />
        </div>
      </div>

      {/* Right Vial */}
      <div className="vial vial-right absolute top-[8%] right-[3%] z-10 h-[80%] w-[33%]">
        <div className="vial-float vial-float-right relative size-full">
          <Image
            src="/prod-pngs/epita.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 32vw, 210px"
            className="rotate-[10deg] object-contain object-center drop-shadow-lg"
          />
        </div>
      </div>

      {/* Center Vial */}
      <div className="vial vial-main absolute top-0 left-[29%] z-20 h-full w-[42%]">
        <div className="vial-float vial-float-main relative size-full">
          <Image
            src="/prod-pngs/glp-3.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 42vw, 270px"
            className="object-contain object-center drop-shadow-xl"
          />
        </div>
      </div>

      <style jsx>{`
        /* Entrance Animation */

        .vial {
          animation: vial-enter 0.85s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }

        .vial-main {
          animation-delay: 0s;
        }

        .vial-left {
          animation-delay: 0.15s;
        }

        .vial-right {
          animation-delay: 0.3s;
        }

        @keyframes vial-enter {
          from {
            opacity: 0;
            transform: translate3d(80px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* Continuous Floating */

        .vial-float {
          will-change: transform;
          backface-visibility: hidden;
          animation: vial-float 4.5s ease-in-out infinite;
        }

        .vial-float-main {
          --float-distance: -10px;
          animation-delay: 1s;
        }

        .vial-float-left {
          --float-distance: -8px;
          animation-delay: 1.2s;
        }

        .vial-float-right {
          --float-distance: -8px;
          animation-delay: 1.4s;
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
            animation-duration: 5s;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .vial,
          .vial-float {
            animation: none;
            transform: none;
            will-change: auto;
          }
        }
      `}</style>
    </figure>
  );
}
