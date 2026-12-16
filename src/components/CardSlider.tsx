"use client";

import { useEffect, useMemo, useState } from "react";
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
  const { addItem, openCart } = useCart();

  const variants = product.variants || [];
  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasDiscount =
    price != null && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  const canAdd = Boolean(
    variant &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) > 0) &&
    variant.price != null &&
    Number.isFinite(Number(variant.price))
  );

  const handleAddToCart = () => {
    if (!variant || !canAdd) return;

    addItem(product, variant, 1);
    openCart();
  };

return (
  <article className="group relative flex h-full w-[175px] shrink-0 flex-col overflow-hidden rounded-2xl border border-secondary/35 bg-white p-1.5 shadow-[0_3px_15px_rgba(2,28,48,0.05)] transition-all duration-300 hover:border-secondary hover:shadow-[0_8px_25px_rgba(221,165,32,0.12)] sm:w-[230px] sm:p-2 lg:w-[260px]">
    {/* Product Image */}
    <div className="relative isolate aspect-square overflow-hidden rounded-xl bg-accent-light">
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
            sizes="(max-width: 640px) 175px, (max-width: 1024px) 230px, 260px"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <FlaskConical
              size={44}
              strokeWidth={1.2}
              className="text-primary/30"
            />
          </div>
        )}
      </Link>

      {/* Always Visible Product Details */}
      <Link
        href={productUrl}
        aria-label={`View details of ${product.name}`}
        title="View Product"
        className="group/view absolute top-1.5 right-1.5 z-20 flex size-9 items-center justify-center rounded-lg border border-primary/15 bg-white/95 text-primary shadow-[0_3px_12px_rgba(2,28,48,0.12)] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:top-2.5 sm:right-2.5 sm:size-10 sm:rounded-xl"
      >
        <ArrowUpRight
          strokeWidth={1.8}
          aria-hidden="true"
          className="size-[18px] transition-transform duration-300 motion-safe:group-hover/view:translate-x-0.5 motion-safe:group-hover/view:-translate-y-0.5 sm:size-5"
        />
      </Link>
    </div>

    {/* Product Information */}
    <div className="flex min-w-0 flex-1 flex-col px-1.5 pt-3 pb-1.5 sm:px-3 sm:pt-4 sm:pb-3">
      {/* Product Name */}
      <Link
        href={productUrl}
        className="block w-full rounded-md text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      >
        <h3 className="line-clamp-2 font-heading text-[15px] leading-snug font-bold tracking-[-0.025em] text-primary transition-colors duration-300 hover:text-secondary-dark sm:text-[19px]">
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
            {formatPrice(price) ? (
              <>
                {hasDiscount && (
                  <span className="mb-1 font-sans text-[11px] font-medium text-muted line-through tabular-nums sm:text-xs">
                    {formatPrice(compareAt)}
                  </span>
                )}

                <span className="font-heading text-lg leading-tight font-extrabold tracking-[-0.035em] text-primary tabular-nums sm:text-[23px]">
                  {formatPrice(price)}
                </span>
              </>
            ) : (
              <span className="font-heading text-xs font-semibold text-muted sm:text-sm">
                View Pricing
              </span>
            )}
          </div>

          {/* Always Visible Add to Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!canAdd}
            aria-label={`Add ${product.name} to cart`}
            title={canAdd ? "Add to Cart" : "Unavailable"}
            className="group/cart relative isolate flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[10px] border border-secondary/60 bg-linear-to-br from-secondary-light via-secondary to-secondary-dark text-primary-dark shadow-[0_3px_12px_rgba(221,165,32,0.18)] transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_5px_18px_rgba(221,165,32,0.35)] enabled:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-40 sm:size-11 sm:rounded-xl motion-reduce:transform-none"
          >
            {/* Hover Shine */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full -z-10 w-2/3 skew-x-[-20deg] bg-linear-to-r from-transparent via-white/45 to-transparent transition-[left] duration-700 motion-safe:group-hover/cart:left-[130%]"
            />

            <ShoppingCart
              strokeWidth={1.9}
              aria-hidden="true"
              className="size-[18px] transition-transform duration-300 motion-safe:group-hover/cart:scale-110 sm:size-5"
            />
          </button>
        </div>
      </div>
    </div>
  </article>
);
}

export default function CardSlider({
  currentProduct = null,
}: {
  currentProduct?: Product | null;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreference = () => {
      setReducedMotion(media.matches);
    };

    updatePreference();

    media.addEventListener("change", updatePreference);

    return () => {
      media.removeEventListener("change", updatePreference);
    };
  }, []);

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
  }, [currentProduct]);

  if (!sortedProducts.length) return null;

  return (
    <section
      id="research-favorites"
      aria-labelledby="research-favorites-title"
      className="research-showcase relative isolate overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="showcase-light pointer-events-none absolute inset-0 -z-10"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
          <h2
            id="research-favorites-title"
            data-aos="fade-up"
            className="section-heading text-white"
          >
            Research{" "}
            <span className="bg-linear-to-r from-secondary via-secondary-light to-secondary bg-clip-text text-transparent">
              Without Limits.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl text-md leading-relaxed text-white md:text-xl"
          >
            Discover our collection of research compounds for scientific
            exploration.
          </p>
        </header>

        {/* Product Marquee */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="showcase-mask relative mx-auto w-full"
        >
          {reducedMotion ? (
            <div className="flex gap-3 overflow-x-auto px-2 py-3 sm:gap-5">
              {sortedProducts.map((product) => (
                <ShowcaseCard
                  key={product.id ?? product.slug}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <Marquee
              speed={30}
              direction="left"
              pauseOnHover
              pauseOnClick
              autoFill
              gradient={false}
              className="product-showcase-marquee"
            >
              {sortedProducts.map((product) => (
                <div
                  key={product.id ?? product.slug}
                  className="flex self-stretch px-1.5 py-3 sm:px-2.5"
                >
                  <ShowcaseCard product={product} />
                </div>
              ))}
            </Marquee>
          )}
        </div>

        {/* Section CTA */}
        <div data-aos="fade-up" className="mt-7 flex justify-center">
          <Link
            href="/shop"
            className="group inline-flex h-12 items-center justify-center gap-3 rounded-lg border border-secondary-light/60 bg-linear-to-r from-secondary via-secondary-light to-secondary px-8 font-heading text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:border-white hover:from-white hover:via-accent-light hover:to-white hover:shadow-[0_6px_25px_rgba(248,223,121,0.25)] sm:h-13"
          >
            Explore All Products
            <ArrowUpRight
              size={18}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>

      <style jsx global>{`
        #research-favorites {
          background: linear-gradient(
            120deg,
            #011321 0%,
            #092c43 28%,
            #24516a 50%,
            #10364e 72%,
            #011321 100%
          );

          background-size: 180% 180%;
          animation: research-gradient 16s ease-in-out infinite;
        }

        #research-favorites .showcase-light {
          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(248, 223, 121, 0.12),
              transparent 50%
            ),
            radial-gradient(
              ellipse at 100% 100%,
              rgba(221, 165, 32, 0.08),
              transparent 40%
            );
        }

        #research-favorites .showcase-mask {
          mask-image: linear-gradient(
            to right,
            transparent,
            black 6%,
            black 94%,
            transparent
          );
        }

        #research-favorites .rfm-marquee,
        #research-favorites .rfm-initial-child-container,
        #research-favorites .rfm-child {
          display: flex;
          align-items: stretch;
        }

        #research-favorites
          .product-showcase-marquee:focus-within
          .rfm-marquee {
          animation-play-state: paused;
        }

        @keyframes research-gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }

          50% {
            background-position: 100% 50%;
          }
        }

        @media (hover: hover) and (pointer: fine) {
          #research-favorites .showcase-action {
            opacity: 0;
            pointer-events: none;
          }

          #research-favorites .showcase-view {
            transform: translateY(-8px);
          }

          #research-favorites .showcase-cart {
            transform: translateY(8px);
          }

          #research-favorites article:hover .showcase-action,
          #research-favorites article:focus-within .showcase-action {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
          }

          #research-favorites article:hover .showcase-action:disabled,
          #research-favorites article:focus-within .showcase-action:disabled {
            opacity: 0.4;
          }
        }

        @media (max-width: 640px) {
          #research-favorites .showcase-mask {
            mask-image: linear-gradient(
              to right,
              transparent,
              black 3%,
              black 97%,
              transparent
            );
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #research-favorites {
            animation: none;
          }

          #research-favorites .showcase-mask {
            mask-image: none;
          }

          #research-favorites .showcase-action {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
