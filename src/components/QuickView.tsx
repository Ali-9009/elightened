"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  FlaskConical,
  Minus,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

export default function QuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [cartError, setCartError] = useState("");
  const titleId = useId();
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);

  const variant = product.variants[selectedVariant];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const hasPrice = variant?.price != null;
  const unitPrice = hasPrice ? Number(variant.price) : 0;

  const bundleActive = Boolean(pack && packSize > 1 && quantity >= packSize);
  const discount = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discount) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const inStock = variant?.inStock !== false && stock > 0 && quantity <= stock;

  const canAdd =
    hasPrice && Number.isFinite(unitPrice) && unitPrice >= 0 && inStock;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const handleAddToCart = () => {
    if (!canAdd) return;

    try {
      setCartError("");

      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      onClose();
    } catch (error) {
      setCartError(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-dark/65 p-2 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="quick-view-panel relative max-h-[94dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-2 shadow-2xl sm:p-3"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-30 flex size-8 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 hover:rotate-90 hover:bg-secondary hover:text-primary sm:size-9"
        >
          <X size={18} strokeWidth={1.8} />
        </button>

        <div className="grid gap-2 md:grid-cols-[40%_minmax(0,1fr)]">
          {/* Product Image */}
          <div className="relative border border-gray-300 flex min-h-[220px] flex-col overflow-hidden rounded-xl bg-surface md:min-h-[390px]">
            <div className="relative flex min-h-[220px] flex-1 items-center justify-center">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />
              ) : (
                <FlaskConical
                  size={65}
                  strokeWidth={1.2}
                  className="text-primary/30"
                />
              )}
            </div>

            {/* Image Footer */}
            <div className="flex items-center justify-center gap-2 border-t border-primary/5 bg-white/80 px-3 py-3 backdrop-blur-md">
              <FlaskConical
                size={15}
                strokeWidth={1.7}
                className="text-secondary-dark"
              />

              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                Research Use Only
              </span>
            </div>
          </div>

          {/* Product Information */}
          <div className="flex min-w-0 flex-col p-3 sm:p-5">
            {/* Product Title */}
            <div className="pr-8">
              <h2
                id={titleId}
                className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.035em] text-primary sm:text-[30px]"
              >
                {product.name}
              </h2>
            </div>

            {/* Strength Selection */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-y border-border py-3">
              <div className="flex flex-wrap items-center gap-2">
                {product.variants.map((item, index) => {
                  const selected = selectedVariant === index;

                  const unavailable =
                    item.inStock === false ||
                    (item.stock != null && Number(item.stock) < 1);

                  return (
                    <button
                      key={item.id || index}
                      type="button"
                      disabled={unavailable}
                      onClick={() => {
                        setSelectedVariant(index);
                        setSelectedPack(1);
                        setQuantity(1);
                        setCartError("");
                      }}
                      aria-pressed={selected}
                      className={`inline-flex h-9 min-w-14 items-center justify-center gap-1.5 rounded-full border px-3 font-heading text-sm font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                        selected
                          ? "border-primary bg-linear-to-br from-primary-light to-primary-dark text-white"
                          : "border-border bg-white text-primary hover:border-secondary hover:bg-accent-light"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bundle Heading */}
            <div className="mt-4 mb-3 flex items-center justify-between gap-2">
              <h3 className="font-heading text-base font-extrabold text-primary">
                Bundle & Save
              </h3>

              <span className="text-xs font-bold text-secondary-dark">
                Up to 15% OFF
              </span>
            </div>

            {/* Bundle Cards — 3 Columns */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {PACK_OPTIONS.map((item, index) => {
                const selected = selectedPack === item.quantity;

                const unavailable =
                  variant?.inStock === false || item.quantity > stock;

                const bottleCount = Math.min(item.quantity, 4);

                const packPrice = getPackPrice(
                  unitPrice,
                  item.quantity,
                  item.discountPercent
                );

                return (
                  <button
                    key={item.quantity}
                    type="button"
                    disabled={unavailable}
                    aria-pressed={selected}
                    onClick={() => {
                      const nextPack = selected ? 1 : item.quantity;

                      setSelectedPack(nextPack);
                      setQuantity(nextPack);
                      setCartError("");
                    }}
                    className={`group relative flex min-w-0 flex-col items-center overflow-hidden rounded-xl border text-center transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                      selected
                        ? "border-secondary bg-linear-to-b from-accent to-white ring-1 ring-secondary/40"
                        : "border-border bg-white hover:border-secondary/60 hover:bg-accent-light"
                    }`}
                  >
                    {/* Discount Header */}
                    <div
                      className={`flex w-full items-center justify-center gap-1 py-1.5 font-heading text-[10px] font-extrabold tracking-wide uppercase sm:text-xs ${
                        selected
                          ? "bg-linear-to-r from-secondary-dark via-secondary-light to-secondary text-primary"
                          : "bg-linear-to-r from-primary-dark via-primary-light to-primary-dark text-secondary-light"
                      }`}
                    >
                      Save {item.discountPercent}%
                    </div>

                    {/* Vial Composition */}
                    <div className="relative mt-2 flex h-[52px] w-full items-center justify-center sm:h-[64px]">
                      {Array.from({ length: bottleCount }).map(
                        (_, bottleIndex) => {
                          const offset =
                            (bottleIndex - (bottleCount - 1) / 2) * 12;

                          return (
                            <span
                              key={bottleIndex}
                              className="absolute bottom-0 h-full w-[26px] transition-transform duration-300 group-hover:-translate-y-0.5 sm:w-[32px]"
                              style={{
                                left: `calc(50% + ${offset}px)`,
                                transform: "translateX(-50%)",
                                zIndex: bottleCount - bottleIndex,
                              }}
                            >
                              <Image
                                src="/assets-e/pack.png"
                                alt=""
                                fill
                                sizes="32px"
                                className="object-contain object-bottom"
                              />
                            </span>
                          );
                        }
                      )}
                    </div>

                    {/* Pack Details */}
                    <div className="w-full px-1.5 pt-2 pb-3">
                      <span className="block font-heading text-xs font-extrabold text-primary sm:text-sm">
                        {item.label}
                      </span>

                      <span className="mt-1 block font-heading text-sm font-extrabold tracking-tight text-primary sm:text-lg">
                        {hasPrice ? formatMoney(packPrice) : "—"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Purchase Actions */}
            <div className="mt-auto pt-4">
              <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
                {/* Quantity Selector */}
                <div className="flex h-11 shrink-0 items-center rounded-full border border-border bg-surface">
                  <button
                    type="button"
                    onClick={() => {
                      const nextQuantity = Math.max(1, quantity - 1);

                      const nextPack = [...PACK_OPTIONS]
                        .reverse()
                        .find((item) => nextQuantity >= item.quantity);

                      setQuantity(nextQuantity);
                      setSelectedPack(nextPack?.quantity ?? 1);
                      setCartError("");
                    }}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex size-8 items-center justify-center text-primary transition-colors hover:text-secondary-dark disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Minus size={15} strokeWidth={1.8} />
                  </button>

                  <span className="min-w-6 text-center font-heading text-sm font-bold text-primary tabular-nums">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      const nextQuantity = Math.min(stock, quantity + 1);

                      const nextPack = [...PACK_OPTIONS]
                        .reverse()
                        .find((item) => nextQuantity >= item.quantity);

                      setQuantity(nextQuantity);
                      setSelectedPack(nextPack?.quantity ?? 1);
                      setCartError("");
                    }}
                    disabled={variant?.inStock === false || quantity >= stock}
                    aria-label="Increase quantity"
                    className="flex size-8 items-center justify-center text-primary transition-colors hover:text-secondary-dark disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Plus size={15} strokeWidth={1.8} />
                  </button>
                </div>

                {/* Original Primary Button With Price */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAdd}
                  className="btn-primary h-11 min-w-0 flex-1 gap-2 px-3 sm:h-11 sm:px-4"
                >
                  {!inStock ? (
                    "Out of Stock"
                  ) : !hasPrice ? (
                    "Unavailable"
                  ) : (
                    <>
                      <span>Add to Cart</span>

                      <span
                        aria-hidden="true"
                        className="h-4 w-px bg-current opacity-25"
                      />

                      <span className="font-bold tabular-nums">
                        {formatMoney(totalPrice)}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Bottom Information */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-medium text-muted text-sm">
                  <ShieldCheck size={14} className="text-secondary-dark" />
                  Secure Packaging
                </span>

                <a
                  href={`/products/${product.slug}`}
                  className="group inline-flex items-center gap-1 text-[10px] font-bold text-primary transition-colors hover:text-secondary-dark sm:text-xs"
                >
                  Full Details
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              {cartError && (
                <p role="alert" className="mt-2 text-xs text-red-600">
                  {cartError}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .quick-view-panel {
          animation: quick-view-enter 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @keyframes quick-view-enter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .quick-view-panel {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
