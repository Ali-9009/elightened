"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import {
  ArrowUpRight,
  Fingerprint,
  FileCheck2,
  Microscope,
  QrCode,
  ShieldCheck,
} from "lucide-react";

import { products } from "@/data/products";

const reports = products
  .filter(
    (product) =>
      product.active !== false && product.slug !== "cjc-1295-no-dac-ipamorelin"
  )
  .map((product) => {
    const variant =
      product.variants?.[product.defaultVariant ?? 0] || product.variants?.[0];

    return {
      name: product.name,
      slug: product.slug,
      strength: variant?.label || variant?.strength || "",
    };
  });

const highlights = [
  {
    icon: Fingerprint,
    title: "Full Batch Traceability",
    description: "Connect your compounds to their laboratory records.",
  },
  {
    icon: Microscope,
    title: "Analytical Transparency",
    description: "Explore the science behind your research materials.",
  },
  {
    icon: FileCheck2,
    title: "Accessible Documentation",
    description: "Find relevant certificates in our dedicated library.",
  },
];

function ReportCard({ report }: { report: (typeof reports)[number] }) {
  return (
    <article className="lab-document relative flex flex-col overflow-hidden rounded-xl border border-secondary/25 bg-white p-4 shadow-lg transition-colors duration-300 hover:border-secondary">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
        <div>
          <p className="font-heading text-[11px] font-extrabold tracking-[0.12em] text-primary uppercase">
            Elightened
          </p>

          <p className="text-[9px] font-medium tracking-wider text-muted uppercase">
            Amino Research
          </p>
        </div>

        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-secondary-light">
          <FileCheck2 size={20} strokeWidth={1.5} />
        </div>
      </div>

      {/* Product */}
      <h3 className="mt-3 truncate font-heading text-xl font-extrabold tracking-tight text-primary">
        {report.name}
      </h3>

      <div className="mt-1.5 flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-secondary-dark">
          {report.strength}
        </span>

        <span className="text-[10px] font-medium text-muted">
          Illustrative Report
        </span>
      </div>

      {/* Chromatogram */}
      <div className="mt-3 rounded-lg border border-border bg-linear-to-b from-accent-light to-white p-2">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold uppercase tracking-wide text-muted">
            Example Analysis
          </span>

          <span className="size-1.5 rounded-full bg-secondary" />
        </div>

        <svg
          viewBox="0 0 260 85"
          aria-hidden="true"
          className="mt-1 h-[68px] w-full"
        >
          {[15, 35, 55, 75].map((y) => (
            <line
              key={y}
              x1="0"
              x2="260"
              y1={y}
              y2={y}
              stroke="#021c30"
              strokeOpacity="0.09"
              strokeDasharray="3 4"
            />
          ))}

          <path
            d="M0 72 Q15 70 25 72 T50 71 T75 72 L100 71 Q110 71 115 65 Q120 71 135 71 L151 71 Q165 71 173 25 Q179 -7 185 25 Q193 71 209 71 L260 71 L260 85 L0 85 Z"
            fill="#dda520"
            fillOpacity="0.12"
          />

          <path
            d="M0 72 Q15 70 25 72 T50 71 T75 72 L100 71 Q110 71 115 65 Q120 71 135 71 L151 71 Q165 71 173 25 Q179 -7 185 25 Q193 71 209 71 L260 71"
            fill="none"
            stroke="#b88112"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Report Details */}
      <dl className="mt-2 divide-y divide-border">
        {[
          ["Report Type", "Research Analysis"],
          ["Documentation", "Batch-specific"],
          ["Intended Use", "Laboratory"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 py-2"
          >
            <dt className="text-[11px] text-muted">{label}</dt>

            <dd className="text-right text-[11px] font-bold text-primary">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function ReportColumn({
  direction,
  items,
  reducedMotion,
}: {
  direction: "up" | "down";
  items: typeof reports;
  reducedMotion: boolean;
}) {
  if (!items.length) return null;

  return (
    <div className="lab-column">
      {reducedMotion ? (
        <div className="lab-static-list">
          {items.map((report) => (
            <ReportCard key={report.slug} report={report} />
          ))}
        </div>
      ) : (
        <div className="lab-rotated-track">
          <Marquee
            direction={direction === "up" ? "left" : "right"}
            speed={direction === "up" ? 10 : 12}
            pauseOnHover
            pauseOnClick
            autoFill
            gradient={false}
            className="lab-horizontal-marquee"
          >
            {items.map((report) => (
              <div key={report.slug} className="lab-marquee-slot">
                <div className="lab-card-rotation">
                  <ReportCard report={report} />
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      )}
    </div>
  );
}

export default function LaboratoryTransparency() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreference = () => {
      setReducedMotion(media.matches);
    };

    updatePreference();

    media.addEventListener("change", updatePreference);

    return () => {
      media.removeEventListener("change", updatePreference);
    };
  }, []);

  const firstColumn = reports.filter((_, index) => index % 2 === 0).slice(0, 6);

  const secondColumn = reports
    .filter((_, index) => index % 2 !== 0)
    .slice(0, 6);

  return (
    <section
      aria-labelledby="laboratory-heading"
      className="laboratory-transparency relative isolate overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[44%_minmax(0,1fr)] lg:gap-10">
        {/* Left Content */}
        <div className="relative z-10 min-w-0 py-10 lg:py-14">
          {/* Heading */}
          <h2
            id="laboratory-heading"
            data-aos="fade-up"
            className="section-heading text-white"
          >
            Beyond the Label.
            <span className="block bg-linear-to-r from-secondary via-secondary-light to-secondary bg-clip-text text-transparent">
              Into the Science.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 max-w-lg text-md leading-relaxed text-white sm:text-xl"
          >
            Explore the analytical documentation behind your compounds and make
            informed research decisions.
          </p>

          {/* Highlights */}
          <div className="mt-6 space-y-4">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                data-aos="fade-up"
                data-aos-delay={150 + index * 100}
                className="group flex items-center gap-4"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-secondary/20 bg-secondary/8 text-secondary-light transition-all duration-300 group-hover:border-secondary/70 group-hover:bg-secondary/15 sm:size-12">
                  <Icon size={23} strokeWidth={1.5} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-bold text-white sm:text-base">
                    {title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-white/65 sm:text-sm">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div data-aos="fade-up" data-aos-delay="400" className="mt-7">
            <Link
              href="/coa"
              className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-linear-to-r from-secondary via-secondary-light to-secondary px-7 font-heading text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_25px_rgba(221,165,32,0.25)] sm:h-13 sm:px-9"
            >
              Explore Lab Reports
              <ArrowUpRight
                size={18}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-white/60">
            <ShieldCheck size={15} className="text-secondary-light" />
            Batch-specific research documentation.
          </p>
        </div>

        {/* Right — Opposite Vertical Marquees */}
        <div className="lab-showcase">
          <div className="lab-columns">
            <ReportColumn
              direction="up"
              items={firstColumn}
              reducedMotion={reducedMotion}
            />

            <ReportColumn
              direction="down"
              items={secondColumn}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .laboratory-transparency {
          background:
            radial-gradient(
              ellipse at 85% 45%,
              rgba(57, 110, 139, 0.3),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 15% 100%,
              rgba(221, 165, 32, 0.09),
              transparent 40%
            ),
            linear-gradient(
              115deg,
              #011321 0%,
              #08283e 40%,
              #163b52 75%,
              #011321 100%
            );
        }

        .lab-showcase {
          --lab-height: 600px;
          --card-height: 380px;
          --card-gap: 18px;

          position: relative;
          min-width: 0;
          height: var(--lab-height);
          overflow: hidden;
        }

        .lab-columns {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          height: 100%;
          padding-inline: 4px;

          mask-image: linear-gradient(
            to bottom,
            transparent,
            black 7%,
            black 93%,
            transparent
          );
        }

        .lab-column {
          position: relative;
          container-type: inline-size;
          min-width: 0;
          height: 100%;
          overflow: hidden;
        }

        .lab-rotated-track {
          position: absolute;
          top: 50%;
          left: 50%;
          width: var(--lab-height);
          height: 100cqw;
          transform: translate(-50%, -50%) rotate(90deg);
        }

        .lab-horizontal-marquee {
          width: 100%;
          height: 100%;
          overflow: visible !important;
        }

        .lab-marquee-slot {
          position: relative;
          flex-shrink: 0;
          width: calc(var(--card-height) + var(--card-gap));
          height: 100cqw;
        }

        .lab-card-rotation {
          position: absolute;
          top: 50%;
          left: 50%;
          width: calc(100cqw - 4px);
          height: var(--card-height);

          transform: translate(-50%, -50%) rotate(-90deg);
        }

        .lab-document {
          width: 100%;
          height: var(--card-height);
          box-sizing: border-box;
        }

        .lab-static-list {
          display: flex;
          flex-direction: column;
          gap: var(--card-gap);
          height: 100%;
          overflow-y: auto;
        }

        .lab-static-list .lab-document {
          flex-shrink: 0;
        }

        @media (max-width: 1023px) {
          .lab-showcase {
            --lab-height: 480px;
            max-width: 640px;
            width: 100%;
            margin-inline: auto;
          }
        }

        @media (max-width: 640px) {
          .lab-showcase {
            --lab-height: 420px;
            --card-height: 400px;
            --card-gap: 16px;

            max-width: 340px;
          }

          .lab-columns {
            grid-template-columns: minmax(0, 1fr);
          }

          .lab-column:nth-child(2) {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lab-columns {
            mask-image: none;
          }

          .lab-horizontal-marquee .rfm-marquee {
            animation-play-state: paused !important;
          }
        }
      `}</style>
    </section>
  );
}
