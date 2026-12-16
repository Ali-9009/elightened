"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, FlaskConical, ShoppingCart, LoaderCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

const MAX_VISIBLE_VARIANTS = 2;

const formatPrice = (price: number) => {
  if (price == null || !Number.isFinite(Number(price))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));
};

export default function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
}) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );

  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const { addItem } = useCart();

  const variants = product.variants ?? [];
  const variant = variants[selectedVariant];

  const inStock =
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0);

  const hasPrice =
    variant?.price != null && Number.isFinite(Number(variant.price));

  const canAdd = Boolean(variant && inStock && hasPrice);

  // Always include selected dosage in the visible list.
  const visibleIndices = Array.from(
    { length: Math.min(MAX_VISIBLE_VARIANTS, variants.length) },
    (_, index) => index
  );

  if (
    selectedVariant >= MAX_VISIBLE_VARIANTS &&
    visibleIndices.length === MAX_VISIBLE_VARIANTS
  ) {
    visibleIndices[MAX_VISIBLE_VARIANTS - 1] = selectedVariant;
  }

  const hiddenCount = Math.max(0, variants.length - MAX_VISIBLE_VARIANTS);

  const handleAddToCart = () => {
    if (!canAdd || adding) return;

    try {
      setAdding(true);
      setError("");

      addItem(product, variant, 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add to cart.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-secondary/80 bg-linear-to-br from-primary-light via-primary to-primary-dark p-1.5 shadow-[0_4px_18px_rgba(2,28,48,0.08)] ring-1 ring-secondary/30 transition-all duration-300 hover:border-secondary hover:shadow-[0_8px_30px_rgba(221,165,32,0.16)] sm:p-2">
      {/* Product Image */}
      <div className="relative isolate aspect-square overflow-hidden rounded-xl bg-accent-light">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block size-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={44}
                strokeWidth={1.2}
                className="text-primary/40"
              />
            </div>
          )}
        </Link>

        {/* Always Visible Quick View */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            title="Quick View"
            className="absolute top-1.5 right-1.5 z-20 flex size-9 cursor-pointer items-center justify-center rounded-xl border border-primary/15 bg-white/95 text-primary shadow-[0_3px_12px_rgba(2,28,48,0.12)] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:top-3 sm:right-3 sm:size-10"
          >
            <Eye
              strokeWidth={1.8}
              className="size-[17px] sm:size-5"
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Product Content */}
      <div className="flex min-w-0 flex-1 flex-col px-1.5 pt-3 pb-1.5 sm:px-3 sm:pt-4 sm:pb-3">
        {/* Product Name */}
        <Link
          href={`/products/${product.slug}`}
          className="block w-full rounded-md text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <h3 className="line-clamp-2 font-heading text-[15px] leading-snug font-bold tracking-[-0.025em] text-white transition-colors duration-300 hover:text-secondary-light sm:text-[19px]">
            {product.name}
          </h3>
        </Link>

        {/* Product Variants */}
        <div className="mt-2.5 flex min-h-8 w-full items-center justify-center sm:mt-3">
          {variants.length > 1 ? (
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {visibleIndices.map((index) => {
                const item = variants[index];
                const selected = selectedVariant === index;

                const unavailable =
                  item.inStock === false ||
                  (item.stock != null && Number(item.stock) < 1);

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={unavailable}
                    onClick={() => {
                      setSelectedVariant(index);
                      setError("");
                    }}
                    aria-pressed={selected}
                    title={item.label}
                    className={`inline-flex min-h-7 min-w-11 cursor-pointer items-center justify-center rounded-lg border px-2 py-1 font-heading text-[11px] font-bold whitespace-nowrap transition-all duration-300 enabled:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:min-h-8 sm:min-w-14 sm:px-3.5 sm:text-[13px] ${
                      selected
                        ? "border-secondary-light/80 bg-linear-to-br from-secondary-light via-secondary to-secondary text-primary-dark shadow-[0_2px_10px_rgba(221,165,32,0.18)]"
                        : "border-white/25 bg-white/5 text-white enabled:hover:border-secondary enabled:hover:bg-secondary/10 enabled:hover:text-secondary-light"
                    } ${
                      unavailable
                        ? "cursor-not-allowed! opacity-40 line-through"
                        : ""
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {hiddenCount > 0 && onQuickView && (
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  aria-label={`View ${hiddenCount} more variants of ${product.name}`}
                  className="inline-flex min-h-7 min-w-7 cursor-pointer items-center justify-center rounded-lg border border-secondary/35 bg-secondary/10 px-2 font-heading text-[11px] font-bold text-secondary-light transition-all duration-300 hover:border-secondary hover:bg-secondary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:min-h-8 sm:min-w-8 sm:text-xs"
                >
                  +{hiddenCount}
                </button>
              )}
            </div>
          ) : (
            <span className="inline-flex min-h-7 min-w-11 items-center justify-center rounded-lg border border-secondary-light/80 bg-linear-to-br from-secondary-light via-secondary to-secondary px-3 py-1 font-heading text-[11px] font-bold text-primary-dark shadow-[0_2px_10px_rgba(221,165,32,0.18)] sm:min-h-8 sm:min-w-14 sm:px-3.5 sm:text-[13px]">
              {variant?.label ?? "Standard"}
            </span>
          )}
        </div>

        {/* Bottom Section */}
        <div className="mt-auto pt-3 sm:pt-4">
          {/* Golden Divider */}
          <div
            aria-hidden="true"
            className="h-px w-full bg-linear-to-r from-transparent via-secondary/45 to-transparent"
          />

          {/* Price & Add to Cart */}
          <div className="flex items-center justify-between gap-1.5 pt-3 sm:gap-3 sm:pt-4">
            {/* Price */}
            <div className="flex min-w-0 flex-1 flex-col items-start">
              {hasPrice &&
                variant.compareAt != null &&
                Number(variant.compareAt) > Number(variant.price) && (
                  <span className="mb-1 font-sans text-[10px] font-medium text-white/60 line-through tabular-nums sm:text-xs">
                    {formatPrice(variant.compareAt)}
                  </span>
                )}

              {hasPrice ? (
                <span className="font-heading text-[17px] leading-tight font-extrabold tracking-[-0.035em] text-white tabular-nums sm:text-[23px]">
                  {formatPrice(variant.price)}
                </span>
              ) : (
                <span className="font-heading text-xs font-semibold text-white/80 sm:text-sm">
                  Price pending
                </span>
              )}

              {!inStock && (
                <span className="mt-1 text-[10px] font-medium text-red-300 sm:text-xs">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Always Visible Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canAdd || adding}
              aria-busy={adding}
              aria-label={
                !inStock
                  ? `${product.name} is out of stock`
                  : !hasPrice
                    ? `${product.name} is unavailable`
                    : `Add ${product.name} to cart`
              }
              title={
                !inStock
                  ? "Out of Stock"
                  : !hasPrice
                    ? "Unavailable"
                    : "Add to Cart"
              }
              className="group/cart relative isolate flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-secondary-light/70 bg-linear-to-br from-secondary-light via-secondary to-secondary-dark text-primary-dark shadow-[0_3px_14px_rgba(221,165,32,0.18)] transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_5px_20px_rgba(221,165,32,0.35)] enabled:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-light disabled:cursor-not-allowed disabled:opacity-40 sm:size-11 motion-reduce:transform-none"
            >
              {/* Subtle Shine */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full -z-10 w-2/3 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/40 to-transparent transition-[left] duration-700 motion-safe:group-enabled/cart:group-hover/cart:left-[130%]"
              />

              {adding ? (
                <LoaderCircle
                  strokeWidth={2}
                  className="size-[18px] animate-spin motion-reduce:animate-none sm:size-5"
                  aria-hidden="true"
                />
              ) : (
                <ShoppingCart
                  strokeWidth={1.9}
                  className="size-[18px] transition-transform duration-300 motion-safe:group-hover/cart:scale-110 sm:size-5"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p
            role="alert"
            className="mt-3 rounded-lg border border-red-400/20 bg-red-400/10 px-2 py-2 text-center text-[11px] leading-relaxed text-red-200 sm:text-xs"
          >
            {error}
          </p>
        )}
      </div>
    </article>
  );
}
