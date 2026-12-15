"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  BarChart3,
  Check,
  FileCheck2,
  Gift,
  Handshake,
  Link2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const tiers = [
  {
    name: "Associate",
    rate: 10,
    minimum: 0,
    range: "Under $2,500 / month",
    perks: [
      "Personal referral link",
      "Approved brand assets",
      "Available COA access",
    ],
  },
  {
    name: "Partner",
    rate: 12.5,
    minimum: 2500,
    range: "$2,500–$9,999 / month",
    perks: [
      "All Associate benefits",
      "Audience discount code*",
      "Priority partner support",
    ],
  },
  {
    name: "Senior",
    rate: 15,
    minimum: 10000,
    range: "$10,000–$49,999 / month",
    perks: [
      "All Partner benefits",
      "Dedicated account contact",
      "Early product updates",
    ],
  },
  {
    name: "Laboratory",
    rate: 18,
    minimum: 50000,
    range: "$50,000+ / month",
    perks: [
      "All Senior benefits",
      "Co-branded materials*",
      "Custom volume discussions",
    ],
  },
];

const benefits = [
  {
    icon: BarChart3,
    title: "Performance Insights",
    description: "Monitor qualifying referrals and estimated earnings.",
  },
  {
    icon: Link2,
    title: "Personal Referral Link",
    description: "Connect your research community through a dedicated link.",
  },
  {
    icon: FileCheck2,
    title: "Research Documentation",
    description: "Access available analytical reports and product information.",
  },
  {
    icon: Gift,
    title: "Brand Resources",
    description: "Approved imagery and materials for your partnership.",
  },
  {
    icon: Handshake,
    title: "Dedicated Assistance",
    description: "Support with program requirements and partner inquiries.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Partnerships",
    description: "Collaborate within laboratory research-use guidelines.",
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

/* ==========================================
   EARNINGS CALCULATOR
========================================== */

function EarningsCalculator() {
  const [referralSales, setReferralSales] = useState(5000);

  const activeTier =
    [...tiers].reverse().find((tier) => referralSales >= tier.minimum) ||
    tiers[0];

  const commission = (referralSales * activeTier.rate) / 100;
  const percentage = (referralSales / 50000) * 100;
  const meterProgress = (activeTier.rate / 18) * 100;
  const activeIndex = tiers.findIndex((tier) => tier.name === activeTier.name);

  return (
    <section
      id="earnings"
      aria-labelledby="earnings-heading"
      className="relative min-w-0 scroll-mt-32 rounded-2xl border border-white/20 bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.15)] sm:p-6"
    >
      {/* Calculator Heading */}
      <div className="flex items-center justify-between gap-3">
        <h2
          id="earnings-heading"
          className="font-heading text-lg font-bold tracking-tight text-primary sm:text-xl"
        >
          Earnings Calculator
        </h2>

        <TrendingUp
          size={22}
          strokeWidth={1.7}
          className="text-secondary-dark"
        />
      </div>

      {/* Commission Visual */}
      <div className="relative isolate mt-5 grid grid-cols-[110px_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-xl border border-secondary/25 bg-linear-to-br from-primary-dark via-primary to-primary-light p-4 sm:grid-cols-[138px_minmax(0,1fr)] sm:gap-5 sm:p-5">
        {/* Ambient Gold Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,var(--color-secondary)_0%,transparent_65%)] opacity-20"
        />

        {/* Circular Commission Meter */}
        <div
          className="relative flex size-[110px] items-center justify-center rounded-full p-[6px] sm:size-[138px] sm:p-2"
          style={{
            background: `conic-gradient(
              var(--color-secondary-light) 0%,
              var(--color-secondary) ${meterProgress}%,
              rgba(255,255,255,0.12) ${meterProgress}%,
              rgba(255,255,255,0.12) 100%
            )`,
          }}
        >
          <div className="flex size-full flex-col items-center justify-center rounded-full border border-white/10 bg-linear-to-br from-primary-dark to-primary">
            <strong className="font-heading text-2xl font-extrabold tracking-tight text-secondary-light sm:text-3xl">
              {activeTier.rate}%
            </strong>

            <span className="mt-1 text-[10px] text-white/75 sm:text-xs">
              Commission
            </span>
          </div>
        </div>

        {/* Estimated Earnings */}
        <div className="min-w-0">
          <p className="text-xs font-medium text-white/70 sm:text-sm">
            Estimated Monthly Earnings
          </p>

          <p
            aria-live="polite"
            className="mt-2 break-words font-heading text-[clamp(1.5rem,4vw,2.75rem)] font-extrabold leading-tight tracking-[-0.04em] text-white tabular-nums"
          >
            {formatCurrency(commission)}
          </p>

          <span className="mt-2 inline-block text-xs font-semibold text-secondary-light sm:text-sm">
            {activeTier.name} Level
          </span>
        </div>
      </div>

      {/* Sales Slider */}
      <div className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="referral-sales"
            className="text-xs font-semibold text-muted sm:text-sm"
          >
            Monthly Referral Sales
          </label>

          <span className="font-heading text-lg font-bold text-primary tabular-nums sm:text-xl">
            {formatCurrency(referralSales)}
          </span>
        </div>

        <input
          id="referral-sales"
          type="range"
          min={0}
          max={50000}
          step={100}
          value={referralSales}
          onChange={(event) => setReferralSales(Number(event.target.value))}
          aria-valuetext={formatCurrency(referralSales)}
          className="mt-5 block h-2.5 w-full cursor-pointer appearance-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-4 [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-3 [&::-webkit-slider-thumb]:border-secondary [&::-webkit-slider-thumb]:bg-primary-dark [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-3 [&::-moz-range-thumb]:border-secondary [&::-moz-range-thumb]:bg-primary-dark"
          style={{
            background: `linear-gradient(
              to right,
              var(--color-secondary-dark) 0%,
              var(--color-secondary-light) ${percentage}%,
              var(--color-border) ${percentage}%,
              var(--color-border) 100%
            )`,
          }}
        />

        <div className="mt-3 flex justify-between text-[11px] font-medium text-muted">
          <span>$0</span>
          <span>$25,000</span>
          <span>$50,000</span>
        </div>
      </div>

      {/* Tier Progress Meter */}
      <div className="mt-6 border-t border-primary/10 pt-4">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {tiers.map((tier, index) => (
            <div key={tier.name} className="min-w-0">
              <div
                className={`h-1.5 rounded-full transition-colors duration-500 ${
                  index <= activeIndex
                    ? "bg-linear-to-r from-secondary-dark to-secondary-light"
                    : "bg-primary/10"
                }`}
              />

              <p
                className={`mt-2 text-center text-[9px] font-semibold sm:text-[11px] ${
                  index === activeIndex ? "text-primary" : "text-muted"
                }`}
              >
                {tier.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-5 text-[11px] leading-relaxed text-muted">
        Illustrative estimates on qualifying sales, subject to program approval
        and terms.
      </p>
    </section>
  );
}

/* ==========================================
   PARTNER HERO
========================================== */

function PartnerHero() {
  return (
    <header className="px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
      <div className="relative isolate mx-auto grid max-w-7xl items-center gap-7 overflow-hidden rounded-3xl border border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light p-5 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:p-10">
        {/* Golden Ambient Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,var(--color-secondary)_0%,transparent_60%)] opacity-20"
        />

        {/* Hero Content */}
        <div data-aos="fade-up" className="text-center lg:text-left">
          <h1 className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.12] tracking-[-0.045em] text-white">
            Grow Together.
            <span className="block bg-linear-to-r from-secondary-light via-secondary to-secondary-light bg-clip-text text-transparent">
              Partner with Us.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-[1.8] text-white/75 sm:text-base lg:mx-0">
            Join the Elightened Partner Program and explore commission
            opportunities through qualifying research referrals.
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-5 lg:justify-start">
            <Link
              href="/contact"
              className="btn-primary group border border-secondary-light/60! bg-linear-to-br! from-secondary-light! via-secondary! to-secondary! text-primary-dark! shadow-[0_4px_20px_rgba(221,165,32,0.20)]! before:hidden! hover:brightness-110"
            >
              Become a Partner
              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </Link>

            <a
              href="#commission-tiers"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition-colors duration-300 hover:text-secondary-light"
            >
              View Commission Tiers
              <ArrowRight
                size={17}
                strokeWidth={1.7}
                className="text-secondary-light transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Program Highlights */}
          <div className="mt-7 grid max-w-md grid-cols-2 divide-x divide-white/15 border-t border-white/15 pt-5 lg:mt-8">
            <div className="pr-4">
              <strong className="font-heading text-2xl font-bold tracking-tight text-secondary-light sm:text-3xl">
                Up to 18%
              </strong>

              <p className="mt-1 text-xs text-white/70">
                Illustrative commission
              </p>
            </div>

            <div className="pl-4 sm:pl-6">
              <strong className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                4 Levels
              </strong>

              <p className="mt-1 text-xs text-white/70">
                Partnership structure
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Calculator */}
        <div data-aos="fade-up" data-aos-delay="100" className="min-w-0">
          <EarningsCalculator />
        </div>
      </div>
    </header>
  );
}

/* ==========================================
   COMMISSION CARDS
========================================== */

function CommissionCard({
  tier,
  index,
}: {
  tier: (typeof tiers)[number];
  index: number;
}) {
  const featured = index === tiers.length - 1;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 80}
      className={`group flex h-full min-w-0 flex-col rounded-2xl border bg-white transition-all duration-300 hover:border-secondary hover:shadow-[0_8px_25px_rgba(221,165,32,0.12)] motion-safe:hover:-translate-y-1 ${
        featured ? "border-secondary/70" : "border-primary/15"
      }`}
    >
      {/* Rate Header */}
      <div className="p-3">
        <div
          className={`relative isolate overflow-hidden rounded-xl p-4 sm:p-5 ${
            featured
              ? "bg-linear-to-br from-primary-dark via-primary to-primary-light"
              : "bg-linear-to-br from-surface to-accent-light"
          }`}
        >
          <h3
            className={`font-heading text-lg font-bold tracking-tight ${
              featured ? "text-white" : "text-primary"
            }`}
          >
            {tier.name}
          </h3>

          {/* Commission Rate */}
          <div className="mt-4 flex items-baseline gap-1">
            <strong
              className={`font-heading text-4xl font-extrabold leading-none tracking-[-0.05em] ${
                featured ? "text-secondary-light" : "text-primary"
              }`}
            >
              {tier.rate}%
            </strong>
          </div>

          <p
            className={`mt-1.5 text-xs ${
              featured ? "text-white/70" : "text-muted"
            }`}
          >
            Illustrative commission rate
          </p>

          {/* Tier Level Indicator */}
          <div className="mt-5 grid grid-cols-4 gap-1.5">
            {tiers.map((item, level) => (
              <span
                key={item.name}
                aria-hidden="true"
                className={`h-1.5 rounded-sm ${
                  level <= index
                    ? "bg-linear-to-r from-secondary-dark to-secondary-light"
                    : featured
                      ? "bg-white/15"
                      : "bg-primary/10"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-4 pt-1 pb-5 sm:px-5">
        {/* Minimum Sales */}
        <div className="border-b border-primary/10 pb-4">
          <p className="text-[11px] font-medium text-muted">
            Monthly Qualifying Sales
          </p>

          <p className="mt-1 font-heading text-sm font-bold text-primary">
            {tier.range}
          </p>
        </div>

        {/* Benefits */}
        <ul className="mt-4 flex-1 space-y-3">
          {tier.perks.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-2 font-sans text-sm leading-snug text-primary/85"
            >
              <Check
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-secondary-dark"
              />

              {perk}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link href="/contact" className="btn-primary mt-6 w-full px-3!">
          Become a Partner
          <ArrowUpRight size={16} strokeWidth={1.7} />
        </Link>
      </div>
    </article>
  );
}

function CommissionTiers() {
  return (
    <section
      id="commission-tiers"
      aria-labelledby="commission-heading"
      className="scroll-mt-32 px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Compact Heading */}
        <header
          data-aos="fade-up"
          className="mb-6 flex flex-wrap items-end justify-between gap-3"
        >
          <h2
            id="commission-heading"
            className="font-heading text-2xl font-bold tracking-[-0.035em] text-primary sm:text-3xl"
          >
            Partnership Levels.
          </h2>

          <p className="text-sm text-muted">
            Four illustrative commission tiers.
          </p>
        </header>

        {/* Commission Grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {tiers.map((tier, index) => (
            <CommissionCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>

        {/* Program Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-lg border-l-2 border-secondary bg-surface px-4 py-3.5">
          <ShieldCheck
            size={19}
            strokeWidth={1.7}
            className="mt-0.5 shrink-0 text-secondary-dark"
          />

          <p className="text-xs leading-relaxed text-muted">
            Rates and benefits are illustrative. Final eligibility, commissions,
            discount codes, and partner resources are subject to the approved
            partner agreement.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER BENEFITS
========================================== */

function PartnerBenefits() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <header data-aos="fade-up" className="mb-6 flex items-center gap-5">
          <h2
            id="benefits-heading"
            className="shrink-0 font-heading text-2xl font-bold tracking-[-0.035em] text-primary sm:text-3xl"
          >
            Partner Benefits.
          </h2>

          <div
            aria-hidden="true"
            className="h-px flex-1 bg-linear-to-r from-secondary/50 to-transparent"
          />
        </header>

        {/* Compact Benefit Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 80}
              className="group relative flex min-w-0 items-start gap-3.5 overflow-hidden rounded-xl border border-primary/15 bg-white p-5 transition-all duration-300 hover:border-secondary hover:shadow-[0_5px_20px_rgba(221,165,32,0.08)]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[3px] origin-center scale-y-0 bg-secondary transition-transform duration-300 group-hover:scale-y-100"
              />

              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-primary-dark to-primary-light text-secondary-light transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5">
                <Icon size={23} strokeWidth={1.6} />
              </span>

              <div className="min-w-0">
                <h3 className="font-heading text-base font-bold leading-snug tracking-tight text-primary">
                  {title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER PROGRAM PAGE
========================================== */

export default function PartnerProgramPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <PartnerHero />
      <CommissionTiers />
      <PartnerBenefits />
    </main>
  );
}
