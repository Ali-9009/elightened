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
    <article className="group relative flex h-full w-[175px] shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-transparent bg-white transition-all duration-400 hover:border-secondary sm:w-[230px] lg:w-[260px]">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-white">
        <Link
          href={productUrl}
          aria-label={`View ${product.name}`}
          className="relative block size-full overflow-hidden"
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

        {/* Product Details */}
        <Link
          href={productUrl}
          aria-label={`View details of ${product.name}`}
          title="View Product"
          className="showcase-action showcase-view absolute top-2 right-2 z-20 flex size-8 items-center justify-center rounded-full bg-primary text-white shadow-md transition-all duration-300 hover:bg-secondary-light hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:top-3 sm:right-3 sm:size-10"
        >
          <ArrowUpRight strokeWidth={1.7} className="size-4 sm:size-5" />
        </Link>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!canAdd}
          aria-label={`Add ${product.name} to cart`}
          title={canAdd ? "Add to Cart" : "Unavailable"}
          className="showcase-action showcase-cart absolute right-2 bottom-2 z-20 flex size-8 items-center justify-center rounded-full bg-primary text-white shadow-md transition-all duration-300 hover:bg-secondary-light hover:text-primary active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-40 sm:right-3 sm:bottom-3 sm:size-10"
        >
          <ShoppingCart strokeWidth={1.7} className="size-4 sm:size-5" />
        </button>
      </div>

      {/* Product Information */}
      <div className="flex min-w-0 flex-1 flex-col items-center px-2 pt-1 pb-4 text-center sm:px-4 sm:pt-2 sm:pb-5">
        {/* Product Title */}
        <Link href={productUrl} className="block w-full">
          <h3 className="line-clamp-2 font-heading text-base font-bold leading-tight tracking-tight text-primary transition-colors duration-300 hover:text-secondary-dark sm:text-xl">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1">
            {formatPrice(price) ? (
              <>
                <span className="font-heading text-xl font-extrabold leading-none tracking-tight text-primary tabular-nums sm:text-2xl">
                  {formatPrice(price)}
                </span>

                {hasDiscount && (
                  <span className="text-xs font-medium text-muted line-through">
                    {formatPrice(compareAt)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-xs font-medium text-muted">
                View Pricing
              </span>
            )}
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
            className="group inline-flex h-12 items-center justify-center gap-3 rounded-full border border-secondary-light/60 bg-linear-to-r from-secondary via-secondary-light to-secondary px-8 font-heading text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-1 hover:border-white hover:from-white hover:via-accent-light hover:to-white hover:shadow-[0_6px_25px_rgba(248,223,121,0.25)] sm:h-13"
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
