"use client";

import { Truck, Check } from "lucide-react";
import { CART_SETTINGS, formatCartMoney, useCart } from "@/context/CartContext";

export default function FreeShippingProgress({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { remaining, freeShippingProgress, qualifiesForFreeShipping } =
    useCart();

  const progress = Math.max(0, Math.min(100, freeShippingProgress));

  return (
    <div
      className={`relative overflow-hidden rounded-xl border transition-colors duration-500 ${
        qualifiesForFreeShipping
          ? "border-emerald-200 bg-linear-to-br from-white to-emerald-50"
          : "border-secondary/25 bg-linear-to-br from-white via-accent-light to-accent"
      } ${compact ? "p-3" : "p-5"}`}
    >
      {/* Shipping Message */}
      <div className="flex items-center gap-2.5">
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
            qualifiesForFreeShipping
              ? "bg-emerald-100 text-emerald-700"
              : "border border-secondary/20 bg-white text-primary"
          }`}
        >
          {qualifiesForFreeShipping ? (
            <Check size={20} strokeWidth={2} />
          ) : (
            <Truck size={21} strokeWidth={1.7} />
          )}
        </span>

        <div className="min-w-0 flex-1" aria-live="polite">
          {qualifiesForFreeShipping ? (
            <p className="font-heading text-sm font-bold text-emerald-700">
              Free Shipping Unlocked!
            </p>
          ) : (
            <p className="font-sans text-xs font-medium leading-relaxed text-primary sm:text-[13px]">
              You're{" "}
              <strong className="font-extrabold text-secondary-dark">
                {formatCartMoney(remaining)}
              </strong>{" "}
              away from free shipping.
            </p>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3">
        <div
          role="progressbar"
          aria-label="Free shipping progress"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="relative h-2 overflow-hidden rounded-full bg-primary/10"
        >
          <div
            className={`relative h-full overflow-hidden rounded-full transition-[width,background-color] duration-700 ease-out motion-reduce:transition-none ${
              qualifiesForFreeShipping
                ? "bg-linear-to-r from-emerald-600 to-emerald-400"
                : "bg-linear-to-r from-secondary-dark via-secondary-light to-secondary"
            }`}
            style={{ width: `${progress}%` }}
          >
            <span
              aria-hidden="true"
              className="shipping-shine absolute inset-y-0 w-12 bg-linear-to-r from-transparent via-white/50 to-transparent"
            />
          </div>
        </div>

        {/* Threshold Details */}
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-[10px] leading-relaxed text-muted sm:text-[11px]">
            Free shipping over{" "}
            <strong className="font-bold text-primary">
              {formatCartMoney(CART_SETTINGS.freeShippingThreshold)}
            </strong>
            {" · Before taxes"}
          </p>

          <span
            className={`shrink-0 text-[11px] font-bold tabular-nums ${
              qualifiesForFreeShipping
                ? "text-emerald-700"
                : "text-secondary-dark"
            }`}
          >
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      <style jsx>{`
        .shipping-shine {
          animation: shipping-shine 3s ease-in-out infinite;
        }

        @keyframes shipping-shine {
          0% {
            left: -50px;
          }

          60%,
          100% {
            left: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .shipping-shine {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
