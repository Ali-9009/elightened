"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <figure
      aria-hidden="true"
      className="pointer-events-none relative mx-auto aspect-[595/470] w-full select-none"
    >
      {/* Actual Desktop Size Increase */}
      <div className="absolute inset-0 lg:-inset-[5%] xl:-inset-[7.5%]">
        {/* Back Vial */}
        <div className="vial vial-back absolute top-[13%] left-[33.5%] z-10 h-[52%] w-[21%]">
          <div className="vial-float vial-float-back relative size-full">
            <Image
              src="/prod-pngs/epita.png"
              alt=""
              fill
              priority
              unoptimized
              draggable={false}
              className="-rotate-[14deg] object-contain object-center drop-shadow-lg"
            />
          </div>
        </div>

        {/* Right Vial */}
        <div className="vial vial-right absolute top-[33%] right-[5%] z-20 h-[55%] w-[22%]">
          <div className="vial-float vial-float-right relative size-full">
            <Image
              src="/prod-pngs/glow.png"
              alt=""
              fill
              priority
              unoptimized
              draggable={false}
              className="rotate-[15deg] object-contain object-center drop-shadow-lg"
            />
          </div>
        </div>

        {/* Center Vial */}
        <div className="vial vial-main absolute top-[6%] left-[50%] z-30 h-[70%] w-[27%]">
          <div className="vial-float vial-float-main relative size-full">
            <Image
              src="/prod-pngs/glp-3.png"
              alt=""
              fill
              priority
              unoptimized
              draggable={false}
              className="rotate-[12deg] object-contain object-center drop-shadow-xl"
            />
          </div>
        </div>

        {/* Left Foreground Vial */}
        <div className="vial vial-left absolute top-[24%] left-[12%] z-40 h-[72%] w-[29%]">
          <div className="vial-float vial-float-left relative size-full">
            <Image
              src="/prod-pngs/glp-1.png"
              alt=""
              fill
              priority
              unoptimized
              draggable={false}
              className="-rotate-[28deg] object-contain object-center drop-shadow-xl"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Entrance Animation */

        .vial {
          animation: vial-enter 0.9s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }

        .vial-main {
          animation-delay: 0s;
        }

        .vial-back {
          animation-delay: 0.12s;
        }

        .vial-left {
          animation-delay: 0.24s;
        }

        .vial-right {
          animation-delay: 0.36s;
        }

        @keyframes vial-enter {
          from {
            opacity: 0;
            transform: translate(60px, 20px);
          }

          to {
            opacity: 1;
            transform: translate(0, 0);
          }
        }

        /* Continuous Floating */

        .vial-float {
          animation: vial-float 5s ease-in-out infinite;
        }

        .vial-float-main {
          --float-distance: -10px;
          animation-duration: 5s;
          animation-delay: 1s;
        }

        .vial-float-left {
          --float-distance: -8px;
          animation-duration: 5.5s;
          animation-delay: 1.3s;
        }

        .vial-float-right {
          --float-distance: -7px;
          animation-duration: 4.8s;
          animation-delay: 1.6s;
        }

        .vial-float-back {
          --float-distance: -6px;
          animation-duration: 5.8s;
          animation-delay: 1.9s;
        }

        @keyframes vial-float {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(var(--float-distance));
          }
        }

        /* Mobile Optimization */

        @media (max-width: 640px) {
          .vial-float {
            --float-distance: -5px;
            animation-duration: 5.5s;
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
