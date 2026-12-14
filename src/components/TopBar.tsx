"use client";

import Marquee from "react-fast-marquee";
import { Tag } from "lucide-react";

const offers = [
  { quantity: "Buy 2", discount: "5% OFF" },
  { quantity: "Buy 3–4", discount: "10% OFF" },
  { quantity: "Buy 5–9", discount: "15% OFF" },
  { quantity: "Buy 10+", discount: "20% OFF" },
];

function OfferContent() {
  return (
    <>
      {/* Main Message */}
      <div className="flex shrink-0 items-center gap-2 px-6">
        <Tag size={15} strokeWidth={1.8} className="text-white/90" />

        <span className="font-heading text-xs font-bold tracking-[0.08em] text-white uppercase">
          Buy More, Save More
        </span>
      </div>

      {/* Discount Offers */}
      {offers.map((offer) => (
        <div
          key={offer.quantity}
          className="flex shrink-0 items-center gap-2 border-l border-white/20 px-6"
        >
          <span className="font-sans text-sm font-bold text-white">
            {offer.quantity}
          </span>

          <span className="rounded-md bg-white/15 px-2 py-1 font-sans text-xs font-bold leading-none text-white">
            {offer.discount}
          </span>
        </div>
      ))}
    </>
  );
}

export default function TopBar() {
  return (
    <div className="relative isolate w-full overflow-hidden bg-linear-to-r from-primary-dark via-primary to-primary-dark text-white">
      {/* Subtle Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15),transparent_70%)]"
      />

      {/* Desktop — Static */}
      <div className="mx-auto hidden min-h-10 max-w-7xl items-center justify-center lg:flex">
        <OfferContent />
      </div>

      {/* Mobile — Marquee */}
      <div className="flex h-10 w-full items-center overflow-hidden lg:hidden">
        <Marquee
          speed={35}
          gradient={false}
          pauseOnHover
          autoFill
          direction="left"
          className="topbar-marquee"
        >
          <div className="flex shrink-0 flex-nowrap items-center whitespace-nowrap">
            <OfferContent />
          </div>
        </Marquee>
      </div>
    </div>
  );
}
