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

// Replace both functions in your existing client file.
// Keep the existing tiers, formatCurrency, useState, Link and Lucide imports.
function EarningsCalculator() {
  const [referralSales, setReferralSales] = useState(5000);
  const activeTier =
    [...tiers].reverse().find((tier) => referralSales >= tier.minimum) ||
    tiers[0];
  const commission = (referralSales * activeTier.rate) / 100;
  const nextTier = tiers[tiers.indexOf(activeTier) + 1];
  const maxRate = Math.max(...tiers.map((tier) => tier.rate));
  const maxSales = 50000;
  const progress = (referralSales / maxSales) * 100;

  return (
    <section
      id="earnings"
      aria-labelledby="earnings-heading"
      className="ep-calc"
    >
      <div className="ep-row">
        <h2 id="earnings-heading">Earnings calculator</h2>
        <span className="ep-level">
          <TrendingUp size={16} aria-hidden="true" />
          {activeTier.name}
        </span>
      </div>

      <div className="ep-result" aria-live="polite" aria-atomic="true">
        <p>Estimated monthly earnings</p>
        <div>
          <strong>{formatCurrency(commission)}</strong>
          <span>{activeTier.rate}% commission</span>
        </div>
      </div>

      <ol className="ep-bars" aria-label="Commission rates by tier">
        {tiers.map((tier) => (
          <li
            key={tier.name}
            aria-current={tier === activeTier ? "step" : undefined}
          >
            <div
              className="ep-column"
              style={{ height: `${(tier.rate / maxRate) * 100}%` }}
            >
              <strong>{tier.rate}%</strong>
            </div>
            <span>{tier.name}</span>
          </li>
        ))}
      </ol>

      <div className="ep-controls">
        <div className="ep-row">
          <label htmlFor="referral-sales">Monthly referral sales</label>
          <strong>{formatCurrency(referralSales)}</strong>
        </div>
        <input
          id="referral-sales"
          type="range"
          min={0}
          max={maxSales}
          step={100}
          value={referralSales}
          onChange={(event) => setReferralSales(Number(event.target.value))}
          aria-valuetext={formatCurrency(referralSales)}
          style={{
            backgroundImage: `linear-gradient(to right, var(--color-secondary), var(--color-secondary-light) ${progress}%, rgb(255 255 255 / 19%) ${progress}%)`,
          }}
        />
        <div className="ep-scale" aria-hidden="true">
          <span>$0</span>
          <span>$25,000</span>
          <span>$50,000</span>
        </div>
      </div>

      <p className="ep-next">
        {nextTier ? (
          <span>
            <strong>{formatCurrency(nextTier.minimum - referralSales)}</strong>{" "}
            more in sales to reach <strong>{nextTier.rate}%</strong> commission.
          </span>
        ) : (
          <span>
            You've reached the highest rate of{" "}
            <strong>{activeTier.rate}%</strong>.
          </span>
        )}
      </p>
      <p className="ep-note">
        Estimates are based on qualifying sales. Program approval and terms
        apply.
      </p>
    </section>
  );
}

function PartnerHero() {
  return (
    <header className="ep-hero">
      <div className="ep-shell">
        <svg
          className="ep-waves"
          viewBox="0 0 900 290"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: 19 }, (_, i) => (
            <path
              key={i}
              d={`M -30 ${55 + i * 9} C 220 ${450 - i * 10}, 480 ${-165 + i * 18}, 930 ${140 + i * 9}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.85"
            />
          ))}
        </svg>

        <div className="ep-copy" data-aos="fade-up">
          <div className="ep-kicker">Elightened Partner Program</div>
          <h1>
            Share your link.
            <br />
            <span>
              Earn up to {Math.max(...tiers.map((tier) => tier.rate))}%.
            </span>
          </h1>
          <p>
            Refer researchers to Elightened and earn a commission on qualifying
            sales. Your rate increases as your monthly referrals grow.
          </p>
          <div className="ep-actions">
            <Link href="/contact" className="ep-join">
              Become a Partner <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" style={{ minWidth: 0 }}>
          <EarningsCalculator />
        </div>
      </div>

      <style>{`
        .ep-hero {
          --gold: var(--color-secondary-light);
          --ink: var(--color-primary-dark);
          --heading: var(--font-manrope), sans-serif;
          --subtle: rgb(255 255 255 / 76%);
          padding: clamp(16px, 2vw, 32px) 16px;
          font-family: var(--font-dm-sans), sans-serif;
          color: var(--color-background);
        }
        .ep-shell {
          display: grid; align-items: center; isolation: isolate; position: relative;
          overflow: hidden; max-width: 1280px; margin: auto;
          gap: clamp(26px, 4vw, 66px); padding: clamp(32px, 4vw, 54px) clamp(24px, 5vw, 72px);
          border-radius: 28px;
          background:
            radial-gradient(ellipse 54% 92% at 100% 0%, rgb(248 223 121 / 26%), transparent 78%),
            radial-gradient(ellipse 56% 85% at 30% 118%, rgb(221 165 32 / 17%), transparent 70%),
            linear-gradient(118deg, var(--ink) 2%, var(--color-primary) 36%, var(--color-primary-light) 72%, var(--color-dark-surface));
        }
        .ep-waves {
          position: absolute; pointer-events: none; z-index: -1; bottom: -10%;
          left: 0; height: 40%; width: 76%; color: var(--gold); opacity: .27;
          mask-image: linear-gradient(to right, black 20%, transparent);
        }
        .ep-copy { min-width: 0; text-align: center; }
        .ep-kicker, .ep-actions, .ep-link, .ep-join, .ep-row, .ep-level, .ep-scale {
          display: flex; align-items: center;
        }
        .ep-kicker {
          justify-content: center; gap: 10px; color: var(--gold);
          font: 800 11px/1.5 var(--heading); text-transform: uppercase; letter-spacing: .16em;
        }
        .ep-kicker::before { content: ""; width: 30px; height: 1px; background: currentColor; }
        .ep-copy h1 {
          margin: 20px 0 0; color: inherit;
          font: 800 clamp(2rem, 4.35vw, 3.75rem)/1.12 var(--heading); letter-spacing: -.055em;
        }
        .ep-copy h1 span {
          color: transparent; background: linear-gradient(105deg, var(--color-accent), var(--gold) 50%, var(--color-secondary));
          background-clip: text; -webkit-background-clip: text;
        }
        .ep-copy p { margin: 18px auto 0; max-width: 43ch; color: var(--subtle); font-size: 16px; line-height: 1.7; }
        .ep-actions { justify-content: center; flex-wrap: wrap; gap: 12px 24px; margin-top: 28px; }
        .ep-join, .ep-link {
          gap: 8px; min-height: 46px; font: 700 14px/1.4 var(--heading);
          text-decoration: none; color: inherit;
        }
        .ep-join {
          border-radius: 10px; padding: 14px 22px; color: var(--ink);
          background: linear-gradient(115deg, var(--gold), var(--color-secondary));
          box-shadow: inset 0 1px 0 rgb(255 255 255 / 42%), 0 6px 20px rgb(0 0 0 / 14%);
        }
        .ep-join:hover { filter: brightness(1.07); }
        .ep-link:hover { color: var(--gold); }
        .ep-calc {
          container-type: inline-size; width: 100%; max-width: 520px; margin: auto;
          padding: clamp(18px, 2.2vw, 28px); border-radius: 22px;
          border: 1px solid rgb(255 255 255 / 23%); scroll-margin-top: 8rem;
          background: linear-gradient(150deg, rgb(255 255 255 / 9%), transparent 60%), var(--color-dark-surface);
          box-shadow: inset 0 1px 0 rgb(255 255 255 / 9%), 0 20px 42px rgb(1 19 33 / 26%);
          font-variant-numeric: tabular-nums;
        }
        .ep-row, .ep-scale { justify-content: space-between; gap: 6px 10px; flex-wrap: wrap; }
        .ep-row h2 { margin: 0; color: inherit; font: 800 clamp(16px, 4.5cqw, 20px)/1.3 var(--heading); letter-spacing: -.035em; }
        .ep-level {
          gap: 6px; padding: 6px 9px; border-radius: 8px; font-size: 12px; font-weight: 700;
          color: var(--gold); border: 1px solid rgb(248 223 121 / 26%); background: rgb(248 223 121 / 7%);
        }
        .ep-result { margin-top: 20px; }
        .ep-result p { color: var(--subtle); font-size: 13px; margin: 0 0 4px; }
        .ep-result div { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 14px; }
        .ep-result strong { font: 800 clamp(28px, 9.8cqw, 46px)/1.15 var(--heading); letter-spacing: -.05em; }
        .ep-result span { color: var(--gold); font-size: 13px; font-weight: 600; }
        .ep-bars { list-style: none; display: flex; gap: clamp(5px, 2.4cqw, 12px); margin: 18px 0 20px; padding: 0; }
        .ep-bars li {
          display: flex; flex: 1; min-width: 0; flex-direction: column; justify-content: flex-end;
          position: relative; height: clamp(78px, 24cqw, 106px); margin-bottom: 24px;
        }
        .ep-column {
          display: grid; place-items: start center; padding-top: 8px; border-radius: 8px 8px 3px 3px;
          background: linear-gradient(rgb(255 255 255 / 19%), rgb(255 255 255 / 4%));
          border-top: 2px solid var(--color-silver); font: 700 clamp(13px, 4cqw, 17px)/1.2 var(--heading);
        }
        .ep-bars li > span {
          position: absolute; top: calc(100% + 7px); width: 100%; text-align: center;
          color: var(--subtle); font-size: clamp(10px, 3cqw, 12px); line-height: 1.25;
        }
        .ep-bars [aria-current] .ep-column {
          color: var(--ink); border-color: var(--color-accent);
          background: linear-gradient(165deg, var(--gold), var(--color-secondary));
        }
        .ep-bars [aria-current] > span { color: var(--gold); font-weight: 700; }
        .ep-controls { border-top: 1px solid rgb(255 255 255 / 14%); padding-top: 16px; }
        .ep-controls label { font-size: 13px; font-weight: 600; }
        .ep-controls strong { font: 800 18px/1.2 var(--heading); letter-spacing: -.03em; }
        .ep-controls input {
          display: block; width: 100%; height: 44px; margin: 0; padding: 0;
          appearance: none; cursor: pointer; background-color: transparent;
          background-size: 100% 6px; background-repeat: no-repeat; background-position: center;
        }
        .ep-controls input::-webkit-slider-thumb {
          appearance: none; width: 22px; height: 22px; border-radius: 50%; border: 5px solid var(--gold);
          background: var(--ink); box-shadow: 0 0 0 4px rgb(248 223 121 / 14%);
        }
        .ep-controls input::-moz-range-thumb {
          width: 12px; height: 12px; border-radius: 50%; border: 5px solid var(--gold);
          background: var(--ink); box-shadow: 0 0 0 4px rgb(248 223 121 / 14%);
        }
        .ep-controls input:focus-visible, .ep-actions a:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        .ep-scale { margin-top: -4px; font-size: 11px; color: var(--subtle); }
        .ep-next { margin: 14px 0 0; font-size: 13px; line-height: 1.5; }
        .ep-next strong { color: var(--gold); }
        .ep-note { margin: 8px 0 0; color: var(--subtle); font-size: 11px; line-height: 1.5; }
        @media (min-width: 960px) {
          .ep-shell { grid-template-columns: 1fr 1.04fr; }
          .ep-copy { text-align: left; }
          .ep-copy p { margin-left: 0; }
          .ep-kicker, .ep-actions { justify-content: flex-start; }
        }
        @media (max-width: 600px) {
          .ep-hero { padding: 12px; }
          .ep-shell { padding: 30px 10px 10px; border-radius: 22px; gap: 18px; }
          .ep-copy { padding: 0 6px; }
          .ep-copy p { font-size: 14px; margin-top: 12px; }
          .ep-copy h1 { margin-top: 12px; font-size: clamp(26px, 7.8vw, 36px); }
          .ep-actions { margin-top: 18px; gap: 3px 14px; }
          .ep-kicker { font-size: 10px; }
          .ep-calc { padding: 16px 12px; border-radius: 16px; }
          .ep-waves { bottom: 42%; width: 100%; height: 24%; opacity: .12; }
        }
        @container (max-width: 300px) {
          .ep-bars li > span { font-size: 9px; }
          .ep-row h2 { font-size: 15px; }
          .ep-level { font-size: 10px; padding: 5px; }
          .ep-controls strong { font-size: 15px; }
          .ep-result span { font-size: 12px; }
        }
      `}</style>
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
