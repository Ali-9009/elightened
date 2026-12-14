"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { ArrowUpRight, FlaskConical } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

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
  const variants = product.variants || [];
  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasDiscount =
    price != null && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;
  const strength = variant?.label || variant?.strength || variant?.size || null;

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A2436] transition-all duration-500 hover:-translate-y-1 hover:border-[#DDA520]/60 hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
      {/* Product Image Stage */}
      <Link
        href={productUrl}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden p-2"
      >
        <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-linear-to-br from-[#F8F6EF] via-white to-[#EAE5D8]">
          {/* Soft Gold Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_65%,rgba(221,165,32,0.16),transparent_65%)]"
          />

          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 75vw, (max-width: 1024px) 35vw, 300px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] motion-reduce:transform-none"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={48}
                strokeWidth={1.2}
                className="text-primary/35"
              />
            </div>
          )}

          {/* Strength */}
          {strength && (
            <span className="absolute top-3 left-3 rounded-md border border-[#DDA520]/30 bg-white/90 px-2.5 py-1.5 text-[10px] font-bold text-[#021C30] shadow-sm backdrop-blur-sm sm:text-xs">
              {strength}
              {variants.length > 1 && (
                <span className="ml-1 text-[#B88112]">
                  +{variants.length - 1}
                </span>
              )}
            </span>
          )}

          {/* View Icon */}
          <span className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full border border-white/70 bg-white/90 text-primary shadow-md backdrop-blur-sm transition-all duration-300 group-hover:bg-[#021C30] group-hover:text-white">
            <ArrowUpRight
              size={18}
              strokeWidth={1.7}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
          </span>
        </div>
      </Link>

      {/* Product Details */}
      <div className="flex flex-1 flex-col px-4 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
        {/* Category */}
        <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#DDA520] sm:text-[10px]">
          {product.category || "Research Peptides"}
        </span>

        {/* Name */}
        <Link href={productUrl} className="mt-2 block">
          <h3 className="line-clamp-2 min-h-[42px] font-heading text-base font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#F8DF79] sm:text-lg">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-4">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            {formatPrice(price) ? (
              <>
                <span className="font-heading text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  {formatPrice(price)}
                </span>

                {hasDiscount && (
                  <span className="text-xs font-medium text-white/40 line-through">
                    {formatPrice(compareAt)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-sm font-semibold text-white/65">
                View pricing
              </span>
            )}
          </div>

          <Link
            href={productUrl}
            aria-label={`Explore ${product.name}`}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#DDA520]/35 bg-[#DDA520]/10 text-[#F8DF79] transition-all duration-300 hover:border-[#F8DF79] hover:bg-[#DDA520] hover:text-[#021C30]"
          >
            <ArrowUpRight size={19} strokeWidth={1.7} />
          </Link>
        </div>
      </div>

      {/* Bottom Gold Accent */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-linear-to-r from-[#B88112] via-[#F8DF79] to-transparent transition-transform duration-500 group-hover:scale-x-100"
      />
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
        product.active !== false && product.slug !== currentProduct?.slug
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
                className="h-full w-[245px] shrink-0 px-2 sm:w-[290px] sm:px-2.5"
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
