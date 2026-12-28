"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, FlaskConical, LoaderCircle, ShoppingCart } from "lucide-react";
import { formatCartMoney as formatPrice, useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  onQuickView?: (product: Product) => void;
};

const goldVariant =
  "border-secondary bg-linear-to-br from-secondary-light via-secondary-light to-secondary text-primary-dark shadow-sm shadow-secondary/20";

export default function ProductCard(props: ProductCardProps) {
  return <ProductCardBody key={props.product.slug} {...props} />;
}

function ProductCardBody({ product, onQuickView }: ProductCardProps) {
  const { addItem, hydrated } = useCart();
  const variants = product.variants ?? [];
  const [selectedVariant, setSelectedVariant] = useState(() =>
    Math.max(
      0,
      variants.findIndex(
        (item) =>
          item.inStock !== false &&
          (item.stock == null || Number(item.stock) >= 1)
      )
    )
  );
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const variant = variants[selectedVariant];
  const inStock =
    !!variant &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) >= 1);
  const hasPrice =
    variant?.price != null && Number.isFinite(Number(variant.price));
  const canAdd = hydrated && inStock && hasPrice;

  // Keep the selected strength visible even if the first few are unavailable.
  const visibleIndices = variants.map((_, index) => index);
  if (onQuickView && visibleIndices.length > 3) {
    visibleIndices.length = 3;
    if (selectedVariant > 2) visibleIndices[2] = selectedVariant;
  }
  const hiddenCount = variants.length - visibleIndices.length;

  function handleAddToCart() {
    if (!canAdd || adding || !variant) return;
    setAdding(true);
    setError("");
    try {
      const result: unknown = addItem(product, variant, 1);
      if (
        result === false ||
        (result &&
          typeof result === "object" &&
          (("ok" in result && result.ok === false) ||
            ("success" in result && result.success === false)))
      ) {
        setError("Unable to add this strength. Check your cart quantity.");
      }
    } catch {
      setError("Couldn’t add this item. Please try again.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <article className="group @container relative flex h-full bg-white min-w-0 flex-col overflow-hidden rounded-2xl border border-secondary/35  text-primary shadow-sm shadow-primary/5 transition-[border-color,box-shadow] duration-300 hover:border-secondary hover:shadow-lg hover:shadow-secondary/15">
      {/* Product Image */}
      <div className="relative isolate mx-1.5 mt-1.5 aspect-square overflow-hidden rounded-xl bg-linear-to-b from-background via-accent-light to-accent sm:mx-2 sm:mt-2">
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
              className="object-contain mix-blend-multiply transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.035]"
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
            className="absolute top-1.5 right-1.5 z-10 grid size-9 cursor-pointer place-items-center rounded-lg border border-secondary/35 bg-background/95 text-primary shadow-sm shadow-primary/5 transition-colors hover:border-primary hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:top-2 sm:right-2 sm:size-10 sm:rounded-xl"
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
      <div className="flex min-w-0 flex-1 flex-col px-3 pt-3 pb-3 text-left sm:px-4 sm:pt-3.5 sm:pb-4">
        {/* Product Name */}
        <Link
          href={`/products/${product.slug}`}
          className="block w-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <h3 className="line-clamp-2 font-heading text-[15px] leading-snug font-extrabold tracking-tight text-primary [overflow-wrap:anywhere] hover:text-primary-light sm:text-lg">
            {product.name}
          </h3>
        </Link>

        {/* Product Variants */}
        <div className="mt-2.5 flex min-h-8 w-full items-center">
          {variants.length > 1 ? (
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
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
                    disabled={unavailable || adding}
                    onClick={() => {
                      setSelectedVariant(index);
                      setError("");
                    }}
                    aria-pressed={selected}
                    title={item.label}
                    className={`inline-flex min-h-8 min-w-11 max-w-full cursor-pointer items-center justify-center rounded-lg border px-2 py-1 font-heading text-[11px] font-bold [overflow-wrap:anywhere] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed  sm:px-3 sm:text-xs ${
                      selected
                        ? goldVariant
                        : "border-primary/20 bg-background/80 text-primary enabled:hover:border-secondary enabled:hover:bg-accent"
                    } ${unavailable ? "opacity-55 line-through" : ""}`}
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
                  className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg border border-dashed border-silver bg-background px-2 text-xs font-bold text-primary transition-colors hover:border-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  +{hiddenCount}
                </button>
              )}
            </div>
          ) : (
            <span
              className={`inline-flex min-h-8 max-w-full items-center rounded-lg border px-2.5 py-1 font-heading text-[11px] font-bold [overflow-wrap:anywhere] sm:px-3 sm:text-xs ${goldVariant}`}
            >
              {variant?.label ?? "Standard"}
            </span>
          )}
        </div>

        {/* Bottom Section */}
        <div className="mt-auto pt-3 sm:pt-4">
          <div className="flex items-center justify-between gap-1.5 border-t border-secondary/30 pt-3 sm:gap-2">
            {/* Price */}
            <div className="flex min-w-0 flex-1 flex-col items-start">
              {hasPrice &&
                variant?.compareAt != null &&
                Number(variant.compareAt) > Number(variant.price) && (
                  <span className="mb-0.5 font-sans text-[11px] leading-tight text-primary-light line-through tabular-nums sm:text-xs">
                    {formatPrice(variant.compareAt)}
                  </span>
                )}

              {hasPrice && variant?.price != null ? (
                <span className="font-heading text-[clamp(0.95rem,10cqw,1.375rem)] leading-tight font-extrabold tracking-[-0.035em] text-primary tabular-nums">
                  {formatPrice(variant.price)}
                </span>
              ) : (
                <span className="text-xs font-semibold text-muted">
                  Price pending
                </span>
              )}

              {!inStock && (
                <span className="mt-1 text-[11px] font-semibold text-primary-light">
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
              className="btn-primary group/cart h-11! min-w-11! shrink-0 cursor-pointer gap-2! rounded-xl! px-2! shadow-sm! disabled:cursor-not-allowed disabled:bg-none! disabled:bg-border! disabled:text-primary-light! disabled:opacity-60! disabled:before:hidden disabled:after:hidden @[245px]:px-3.5!"
            >
              {/* Cart Icon */}
              {adding ? (
                <LoaderCircle
                  strokeWidth={2}
                  className="size-[18px] shrink-0 animate-spin motion-reduce:animate-none sm:size-5"
                  aria-hidden="true"
                />
              ) : (
                <ShoppingCart
                  strokeWidth={1.9}
                  className="size-[18px] shrink-0 transition-transform duration-500 ease-out motion-safe:group-enabled/cart:group-hover/cart:-translate-y-0.5 motion-safe:group-enabled/cart:group-hover/cart:-rotate-6 motion-safe:group-enabled/cart:group-hover/cart:scale-110 sm:size-5"
                  aria-hidden="true"
                />
              )}

              {/* Button Text */}
              <span className="hidden font-heading text-[15px] font-bold tracking-tight whitespace-nowrap @[245px]:inline">
                {adding ? "Adding…" : canAdd ? "Add to cart" : "Unavailable"}
              </span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p
            role="alert"
            className="mt-3 rounded-lg border border-silver bg-surface px-2 py-2 text-xs leading-relaxed text-primary"
          >
            {error}
          </p>
        )}
      </div>
    </article>
  );
}
