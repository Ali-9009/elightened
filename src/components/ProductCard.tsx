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
    <article className="group bg-primary relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-secondary p-2 shadow-sm ring-1 ring-secondary transition-all duration-300 hover:shadow-[0_8px_30px_rgba(221,165,32,0.12)]">
      {/* Product Image */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-accent-light">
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
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none "
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={44}
                className="text-primary/40"
                strokeWidth={1.2}
              />
            </div>
          )}
        </Link>

        {/* Quick View */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            title="Quick View"
            className="product-action product-view-action absolute top-2 right-2 z-20 flex size-9 items-center justify-center rounded-full border border-white/20 bg-linear-to-br from-primary-light via-primary to-primary-dark text-white shadow-[0_4px_16px_rgba(2,28,48,0.2)] transition-all duration-300 ease-out hover:border-secondary hover:from-secondary-light hover:via-secondary hover:to-secondary hover:text-primary active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:top-3 sm:right-3 sm:size-11"
          >
            <Eye
              strokeWidth={1.7}
              className="size-4 sm:size-5"
              aria-hidden="true"
            />
          </button>
        )}

        {/* Floating Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!canAdd || adding}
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
          className="product-action product-cart-action absolute right-2 bottom-2 z-20 flex size-9 items-center justify-center rounded-full border border-white/20 bg-linear-to-br from-primary-light via-primary to-primary-dark text-white shadow-[0_4px_16px_rgba(2,28,48,0.2)] transition-all duration-300 ease-out hover:border-secondary hover:from-secondary-light hover:via-secondary hover:to-secondary hover:text-primary active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-40 sm:right-3 sm:bottom-3 sm:size-11"
        >
          {adding ? (
            <LoaderCircle
              strokeWidth={1.8}
              className="size-4 animate-spin motion-reduce:animate-none sm:size-5"
              aria-hidden="true"
            />
          ) : (
            <ShoppingCart
              strokeWidth={1.7}
              className="size-4 sm:size-5"
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      {/* Product Content */}
      <div className="flex min-w-0 flex-1 flex-col items-center px-2.5 pt-2 pb-4 text-center sm:px-4 sm:pt-3 sm:pb-5">
        {/* Product Name */}
        <Link
          href={`/products/${product.slug}`}
          className="block w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <h3 className="line-clamp-2 font-heading text-base font-bold leading-snug tracking-[-0.025em] text-white transition-colors duration-300 hover:text-secondary sm:text-xl">
            {product.name}
          </h3>
        </Link>

        {/* Variants */}
        <div className="mt-3 flex min-h-9 w-full items-center justify-center">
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
                    className={`relative inline-flex min-h-8 min-w-14 items-center justify-center rounded-full border px-2.5 py-1.5 font-heading text-xs font-bold whitespace-nowrap transition-all duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:min-w-16 sm:px-4 sm:text-sm ${
                      selected
                        ? "border-secondary bg-linear-to-br from-secondary-light via-secondary to-secondary-dark text-primary-dark shadow-[0_3px_12px_rgba(221,165,32,0.2)]"
                        : "border-white/20 bg-white/5 text-white/90 enabled:hover:border-secondary/60 enabled:hover:bg-white/10 enabled:hover:text-secondary-light"
                    } ${unavailable ? "cursor-not-allowed opacity-40 line-through" : ""}`}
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
                  className="inline-flex min-h-8 items-center justify-center rounded-full border border-white/20 bg-white/5 px-2 text-xs font-bold text-secondary-light transition-all duration-300 hover:border-secondary hover:bg-secondary/10 sm:px-3"
                >
                  +{hiddenCount}
                </button>
              )}
            </div>
          ) : (
            <span className="inline-flex min-h-8 min-w-14 items-center justify-center rounded-full border border-secondary bg-linear-to-br from-secondary-light via-secondary to-secondary-dark px-3 py-1.5 font-heading text-xs font-bold text-primary-dark shadow-[0_3px_12px_rgba(221,165,32,0.2)] sm:min-w-16 sm:px-4 sm:text-sm">
              {variant?.label ?? "Standard"}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="mt-auto pt-3.5">
          <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1">
            <span className="font-heading text-xl font-bold leading-none tracking-tight text-white tabular-nums sm:text-[26px]">
              {hasPrice ? formatPrice(variant.price) : "Price pending"}
            </span>

            {hasPrice &&
              variant.compareAt != null &&
              Number(variant.compareAt) > Number(variant.price) && (
                <span className="text-xs font-medium text-muted line-through tabular-nums sm:text-sm">
                  {formatPrice(variant.compareAt)}
                </span>
              )}
          </div>

          {!inStock && (
            <span className="mt-2 block text-xs font-medium text-muted">
              Out of Stock
            </span>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-2 text-center text-xs text-red-600">
            {error}
          </p>
        )}
      </div>

      <style jsx>{`
        @media (hover: hover) and (pointer: fine) {
          .product-action {
            opacity: 0;
            pointer-events: none;
          }

          .product-view-action {
            transform: translateY(-10px) scale(0.9);
          }

          .product-cart-action {
            transform: translateY(10px) scale(0.9);
          }

          article:hover .product-action,
          article:focus-within .product-action {
            opacity: 1;
            transform: translateY(0) scale(1);
            pointer-events: auto;
          }

          article:hover .product-action:disabled,
          article:focus-within .product-action:disabled {
            opacity: 0.4;
          }

          article:hover .product-action:not(:disabled):active {
            transform: scale(0.92);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .product-action {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </article>
  );
}
