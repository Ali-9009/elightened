"use client";

import Image from "next/image";
import Link from "next/link";
import {
  QrCode,
  Hash,
  ArrowUpRight,
  ShieldCheck,
  ScanLine,
} from "lucide-react";

const verificationSteps = [
  {
    icon: QrCode,
    title: "Scan Your Vial",
    description: "Access the laboratory documentation behind your product.",
  },
  {
    icon: Hash,
    title: "Verify Your Batch",
    description: "Find the corresponding certificate using your batch number.",
  },
];

export default function ProductVerification() {
  return (
    <section
      aria-labelledby="verification-heading"
      className="verification-section relative isolate w-full overflow-hidden px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[48%_52%] lg:gap-6">
        {/* Verification Content */}
        <div className="relative z-10 min-w-0">
          <div data-aos="fade-up" className="mb-4 flex items-center gap-2.5">
            <ShieldCheck
              size={19}
              strokeWidth={1.6}
              className="text-secondary-light"
            />

            <span className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-secondary-light">
              Transparency by Design
            </span>
          </div>

          {/* Heading */}
          <h2
            id="verification-heading"
            data-aos="fade-up"
            data-aos-delay="50"
            className="section-heading text-white"
          >
            Trust the Science.
            <span className="block bg-linear-to-r from-secondary via-secondary-light to-secondary bg-clip-text text-transparent">
              Verify the Details.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 max-w-lg text-md leading-[1.8] text-white sm:text-xl"
          >
            Every batch tells a story. Explore laboratory results and
            batch-specific certificates with complete transparency.
          </p>

          {/* Verification Cards */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {verificationSteps.map(
              ({ icon: Icon, title, description }, index) => (
                <div
                  key={title}
                  data-aos="fade-up"
                  data-aos-delay={150 + index * 100}
                  className="group relative isolate overflow-hidden rounded-xl border border-white/15 bg-linear-to-br from-white/10 to-white/3 p-3 transition-all duration-500 hover:-translate-y-1 hover:border-secondary/60 sm:p-5 motion-reduce:transform-none"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-secondary/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <Icon
                    strokeWidth={1.4}
                    className="size-7 text-secondary-light transition-transform duration-500 group-hover:scale-110 sm:size-9 motion-reduce:transform-none"
                    aria-hidden="true"
                  />

                  <h3 className="mt-3 font-heading text-sm font-bold tracking-tight text-white sm:text-lg">
                    {title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-white/65 sm:text-sm">
                    {description}
                  </p>
                </div>
              )
            )}
          </div>

          {/* CTA */}
          <div data-aos="fade-up" data-aos-delay="350" className="mt-7">
            <Link
              href="/coa"
              className="group relative isolate inline-flex h-12 items-center justify-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-secondary via-secondary-light to-secondary px-7 font-heading text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_30px_rgba(221,165,32,0.2)] sm:h-13 sm:px-9"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              Explore COA Library
              <ArrowUpRight
                size={18}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Product Verification Visual */}
        <figure
          data-aos="fade-up"
          data-aos-delay="150"
          className="relative isolate flex min-h-[340px] flex-col items-center justify-center sm:min-h-[420px] lg:min-h-[490px]"
        >
          {/* Ambient Lighting */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,rgba(100,166,195,0.2),transparent_65%)]"
          />

          {/* Verification Frame */}
          <div className="relative flex h-[300px] w-[240px] items-center justify-center sm:h-[370px] sm:w-[300px] lg:h-[420px] lg:w-[340px]">
            {/* Scanner Corners */}
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-10 w-10 rounded-tl-xl border-t-2 border-l-2 border-secondary-light/70"
            />
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 h-10 w-10 rounded-tr-xl border-t-2 border-r-2 border-secondary-light/70"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-10 w-10 rounded-bl-xl border-b-2 border-l-2 border-secondary-light/70"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 h-10 w-10 rounded-br-xl border-r-2 border-b-2 border-secondary-light/70"
            />

            {/* Vial Image */}
            <div className="verification-vial relative h-[90%] w-[85%]">
              <Image
                src="/assets-e/verification-vial.png"
                alt="Example research vial with QR code and batch identification"
                fill
                sizes="(max-width: 640px) 220px, 320px"
                className="object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.3)]"
              />
            </div>

            {/* Animated Scanner */}
            <div
              aria-hidden="true"
              className="verification-scan pointer-events-none absolute inset-x-3 top-0 z-20"
            >
              <div className="h-[2px] bg-linear-to-r from-transparent via-secondary-light to-transparent shadow-[0_0_15px_rgba(248,223,121,0.7)]" />
              <div className="h-14 bg-linear-to-b from-secondary-light/10 to-transparent" />
            </div>

            {/* Scanner Label */}
            <div className="absolute -top-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap border border-secondary/30 bg-primary px-3 py-2 text-secondary-light">
              <ScanLine size={15} strokeWidth={1.6} />

              <span className="text-[10px] font-bold uppercase tracking-[0.15em]">
                Batch Verification
              </span>
            </div>
          </div>

          <figcaption className="mt-5 flex items-center gap-2 text-xs text-white/55">
            <span className="size-1.5 rounded-full bg-secondary" />
            For demonstration purposes only.
          </figcaption>
        </figure>
      </div>

      <style jsx>{`
        .verification-section {
          background:
            radial-gradient(
              ellipse at 90% 50%,
              rgba(43, 98, 128, 0.55),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 0% 100%,
              rgba(221, 165, 32, 0.08),
              transparent 40%
            ),
            linear-gradient(
              115deg,
              #011321 0%,
              #021c30 35%,
              #103a52 75%,
              #08283e 100%
            );
        }

        .verification-vial {
          animation: verification-float 5s ease-in-out infinite;
        }

        .verification-scan {
          animation: verification-scan 4s ease-in-out infinite;
        }

        @keyframes verification-float {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes verification-scan {
          0%,
          100% {
            top: 5%;
            opacity: 0;
          }

          15% {
            opacity: 1;
          }

          80% {
            opacity: 1;
          }

          90% {
            top: 85%;
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .verification-vial,
          .verification-scan {
            animation: none;
          }

          .verification-scan {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
