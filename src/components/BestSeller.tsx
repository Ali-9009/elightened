"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { ArrowUpRight, FlaskConical, ShoppingCart } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

function formatPrice(value?: number) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value));
}

function ShowcaseCard({ product }: { product: Product }) {
  const { addItem, hydrated } = useCart();

  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasPrice = price != null && Number.isFinite(Number(price));

  const hasDiscount =
    hasPrice && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  const inStock =
    !!variant &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) > 0);

  const canAdd =
    hydrated &&
    !!variant &&
    inStock &&
    hasPrice &&
    variant.price != null &&
    Number.isFinite(Number(variant.price));

  // Direct Add to Cart
  const handleAddToCart = () => {
    if (!canAdd || !variant) return;

    addItem(product, variant, 1);
  };

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-secondary/70 bg-linear-to-br from-primary-light via-primary to-primary-dark p-1.5 shadow-[0_4px_18px_rgba(2,28,48,0.08)] transition-all duration-300 hover:border-secondary hover:shadow-[0_8px_28px_rgba(221,165,32,0.18)] sm:p-2">
      {/* Product Image */}
      <div className="relative isolate aspect-square overflow-hidden rounded-xl bg-white">
        <Link
          href={productUrl}
          aria-label={`View ${product.name}`}
          className="relative block size-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 220px, 270px"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-accent-light">
              <FlaskConical
                size={46}
                strokeWidth={1.2}
                className="text-primary/35"
              />
            </div>
          )}
        </Link>

        {/* Product Strength */}
        {strength && (
          <span className="pointer-events-none absolute top-2 left-2 z-10 inline-flex min-h-7 max-w-[65%] items-center gap-1 rounded-lg border border-secondary/40 bg-white/95 px-2.5 py-1 font-heading text-[11px] font-bold text-primary shadow-[0_2px_8px_rgba(2,28,48,0.06)] sm:top-3 sm:left-3 sm:text-xs">
            <span className="truncate">{strength}</span>

            {variants.length > 1 && (
              <span className="shrink-0 font-extrabold text-secondary-dark">
                +{variants.length - 1}
              </span>
            )}
          </span>
        )}
      </div>

      {/* Product Content */}
      <div className="flex min-w-0 flex-1 flex-col px-2 pt-3 pb-2 sm:px-3 sm:pt-4 sm:pb-3">
        {/* Category */}
        <span className="truncate text-center font-heading text-[9px] font-bold uppercase tracking-[0.15em] text-secondary-light sm:text-[10px]">
          {product.category || "Research Peptides"}
        </span>

        {/* Product Name */}
        <Link
          href={productUrl}
          className="mt-1.5 block w-full rounded-md text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <h3 className="line-clamp-2 font-heading text-[17px] leading-snug font-bold tracking-[-0.025em] text-white transition-colors duration-300 hover:text-secondary-light sm:text-lg">
            {product.name}
          </h3>
        </Link>

        {/* Bottom Section */}
        <div className="mt-auto pt-3 sm:pt-4">
          {/* Golden Divider */}
          <div
            aria-hidden="true"
            className="h-px w-full bg-linear-to-r from-transparent via-secondary/50 to-transparent"
          />

          {/* Price & Cart */}
          <div className="flex items-center justify-between gap-2 pt-3 sm:pt-4">
            {/* Price */}
            <div className="flex min-w-0 flex-1 flex-col items-start">
              {hasPrice ? (
                <>
                  {hasDiscount && (
                    <span className="mb-1 font-sans text-[11px] font-medium text-white/60 line-through tabular-nums sm:text-xs">
                      {formatPrice(compareAt)}
                    </span>
                  )}

                  <span className="font-heading text-xl leading-tight font-extrabold tracking-[-0.035em] text-white tabular-nums sm:text-2xl">
                    {formatPrice(price)}
                  </span>
                </>
              ) : (
                <span className="font-heading text-xs font-semibold text-white/80 sm:text-sm">
                  View Pricing
                </span>
              )}

              {!inStock && (
                <span className="mt-1 text-[11px] font-medium text-red-300">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Direct Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canAdd}
              aria-label={
                !inStock
                  ? `${product.name} is out of stock`
                  : !canAdd
                    ? `${product.name} is unavailable`
                    : `Add ${product.name}${strength ? ` ${strength}` : ""} to cart`
              }
              title={
                !inStock
                  ? "Out of Stock"
                  : !canAdd
                    ? "Unavailable"
                    : "Add to Cart"
              }
              className="group/cart relative isolate flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[10px] border border-secondary-light/70 bg-linear-to-br from-secondary-light via-secondary to-secondary-dark text-primary-dark shadow-[0_3px_14px_rgba(221,165,32,0.18)] transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_5px_20px_rgba(221,165,32,0.35)] enabled:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-light disabled:cursor-not-allowed disabled:opacity-40 sm:size-11 sm:rounded-xl motion-reduce:transform-none"
            >
              {/* Golden Shine */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full -z-10 w-2/3 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/50 to-transparent transition-[left] duration-700 motion-safe:group-hover/cart:left-[130%]"
              />

              <ShoppingCart
                strokeWidth={1.9}
                aria-hidden="true"
                className="size-[19px] transition-transform duration-300 motion-safe:group-hover/cart:scale-110 sm:size-[21px]"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function BestSeller({
  currentProduct = null,
  title = "Related",
  highlight = "Compounds.",
  description = "Discover more compounds for your research.",
}: {
  currentProduct?: Product | null;
  title?: string;
  highlight?: string;
  description?: string;
}) {
  const sortedProducts = useMemo(() => {
    const displayProducts = products.filter(
      (product) =>
        product.active !== false &&
        product.slug !== currentProduct?.slug &&
        product.slug !== "cjc-1295-no-dac-ipamorelin"
    );

    return currentProduct
      ? [...displayProducts].sort((a, b) => {
          const aMatch = a.category === currentProduct.category ? 1 : 0;
          const bMatch = b.category === currentProduct.category ? 1 : 0;

          return bMatch - aMatch;
        })
      : displayProducts;
  }, [currentProduct?.slug, currentProduct?.category]);

  if (!sortedProducts.length) return null;

  return (
    <section
      id="bestsellers"
      aria-labelledby="bestsellers-title"
      className="relative w-full overflow-hidden bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2
            id="bestsellers-title"
            data-aos="fade-up"
            data-aos-delay="75"
            className="section-heading text-primary"
          >
            {title}{" "}
            <span className="bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
              {highlight}
            </span>
          </h2>
        </header>

        {/* Product Marquee */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="relative overflow-hidden"
        >
          <Marquee
            direction="left"
            speed={28}
            pauseOnHover
            pauseOnClick
            autoFill
            gradient={false}
            className="related-product-marquee"
          >
            {sortedProducts.map((product) => (
              <div
                key={product.id ?? product.slug}
                className="h-full w-[215px] shrink-0 px-1.5 sm:w-[255px] sm:px-2 lg:w-[280px] lg:px-2.5"
              >
                <ShowcaseCard product={product} />
              </div>
            ))}
          </Marquee>

          {/* Left Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-linear-to-r from-white to-transparent sm:w-12"
          />

          {/* Right Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-linear-to-l from-white to-transparent sm:w-12"
          />
        </div>
      </div>
    </section>
  );
}
