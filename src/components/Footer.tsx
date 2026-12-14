import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "COA", href: "/coa" },
      { label: "Partner Program", href: "/partner-program" },
      { label: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Refund and Returns", href: "/refund-returns" },
    ],
  },
];

function PaymentMethods() {
  const paymentClass =
    "flex h-10 w-[66px] items-center justify-center rounded-lg border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:h-11 sm:w-[74px]";

  return (
    <ul
      aria-label="Accepted payment methods"
      className="flex flex-wrap items-center gap-2 sm:gap-3"
    >
      {/* American Express */}
      <li className={paymentClass} aria-label="American Express">
        <span className="flex h-7 w-12 flex-col items-center justify-center rounded-xs bg-[#006FCF] font-[Arial] text-[7px] leading-[1.1] font-extrabold tracking-tight text-white">
          AMERICAN
          <br />
          EXPRESS
        </span>
      </li>

      {/* Visa */}
      <li className={paymentClass} aria-label="Visa">
        <span className="font-[Arial] text-[22px] font-black tracking-[-1.5px] text-[#1434CB] italic">
          VISA
        </span>
      </li>

      {/* Mastercard */}
      <li className={paymentClass} aria-label="Mastercard">
        <span className="flex flex-col items-center gap-0.5">
          <span className="relative block h-5 w-[34px]">
            <span className="absolute top-0 left-0 size-5 rounded-full bg-[#EB001B]" />
            <span className="absolute top-0 right-0 size-5 rounded-full bg-[#F79E1B] mix-blend-multiply" />
          </span>

          <span className="font-[Arial] text-[7px] leading-none font-semibold text-[#252525]">
            mastercard
          </span>
        </span>
      </li>

      {/* Venmo */}
      <li className={paymentClass} aria-label="Venmo">
        <span className="flex items-center gap-0.5 font-[Arial] font-extrabold italic text-[#008CFF]">
          <span className="text-xl leading-none">V</span>
          <span className="text-[11px]">venmo</span>
        </span>
      </li>

      {/* Zelle */}
      <li className={paymentClass} aria-label="Zelle">
        <span className="font-[Arial] text-[23px] font-extrabold tracking-[-1.8px] text-[#6D1ED4]">
          Zelle
        </span>
      </li>
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate w-full overflow-hidden bg-[linear-gradient(125deg,#011321_0%,#092b40_40%,#163b52_70%,#011321_100%)] text-white">
      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(221,165,32,0.09),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.04),transparent_50%)]"
      />

      {/* Gold Top Edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-secondary/70 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-12 lg:grid-cols-[1.5fr_0.8fr_0.8fr_0.9fr] lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Elightened Amino Research homepage"
              className="inline-flex items-center"
            >
              <Image
                src="/assets-e/elightened.png"
                alt="Elightened Amino Research"
                width={200}
                height={100}
                className="h-auto w-[150px] object-contain brightness-0 invert sm:w-[170px]"
              />
            </Link>

            <p className="mt-4 max-w-[290px] font-sans text-sm text-white/80 sm:text-[18px]">
              Advancing scientific research through quality compounds,
              transparency, and precision.
            </p>
          </div>

          {/* Navigation Columns */}
          {footerLinks.map((column) => (
            <nav
              key={column.title}
              aria-label={`${column.title} footer links`}
              className="min-w-0"
            >
              <h3 className="font-heading text-base font-bold tracking-tight text-white sm:text-lg">
                {column.title}
              </h3>

              <span
                aria-hidden="true"
                className="mt-2.5 mb-5 block h-0.5 w-7 bg-linear-to-r from-secondary to-secondary-light"
              />

              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 font-sans text-md font-medium text-white/90 transition-colors duration-300 hover:text-secondary-light sm:text-lg"
                    >
                      {link.label ?? ("name" in link ? link.name : undefined)}

                      <ArrowUpRight
                        aria-hidden="true"
                        size={13}
                        strokeWidth={1.7}
                        className="-translate-x-1 text-secondary-light opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Research Disclaimer */}
        <section
          aria-labelledby="footer-fda-title"
          className="relative isolate overflow-hidden rounded-xl border border-secondary/20 bg-linear-to-br from-white/6 to-white/2 p-4 sm:p-5"
        >
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[3px] bg-linear-to-b from-secondary-light via-secondary to-secondary-dark"
          />

          <div className="flex items-start gap-3 sm:gap-4">
            <ShieldAlert
              size={25}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0 text-secondary-light"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <h3
                id="footer-fda-title"
                className="font-heading text-sm font-bold text-secondary-light sm:text-base"
              >
                FDA Disclaimer
              </h3>

              <p className="mt-2 font-sans text-sm font-medium leading-[1.8] text-white/80 sm:text-md">
                These products and statements have not been evaluated or
                approved by the United States Food and Drug Administration.
                Products are intended exclusively for laboratory and in-vitro
                research, not for human or animal consumption. They are not
                intended to diagnose, treat, cure, mitigate, or prevent any
                disease or health condition.
              </p>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <div className="flex flex-col gap-4 border-b border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-sm font-bold text-white sm:text-base">
              Payment Methods
            </h3>

            <p className="mt-1 font-sans text-xs text-white/90 sm:text-sm">
              Available payment options are displayed at checkout.
            </p>
          </div>

          <PaymentMethods />
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-xs text-white/90 sm:text-sm">
            © {new Date().getFullYear()} Elightened Amino Research. All rights
            reserved.
          </p>

          <p className="flex items-center gap-2 font-heading text-xs font-medium tracking-wide text-secondary-light sm:text-sm">
            <span className="size-1.5 rounded-full bg-secondary-light shadow-[0_0_8px_rgba(248,223,121,0.4)]" />
            Defined by Science. Driven by Precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
