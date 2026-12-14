"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import QuickView from "./QuickView";

const PRODUCTS_PER_PAGE = 8;

export default function ProductGrid() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);

  const activeProducts = products.filter((product) => product.active !== false);

  const displayedProducts = activeProducts.slice(0, visibleCount);

  const hasMoreProducts = visibleCount < activeProducts.length;

  const progress = activeProducts.length
    ? (displayedProducts.length / activeProducts.length) * 100
    : 0;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PRODUCTS_PER_PAGE);
  };

  return (
    <section
      id="shop"
      aria-labelledby="collection-heading"
      className="px-4 sm:px-6 py-12 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <header data-aos="fade-up" className="mb-8 text-center">
          <h2 id="collection-heading" className="section-heading">
            Research <span className="text-primary">Favorites.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-sans md:text-xl text-md leading-7 text-gray-600">
            Discover our most popular research compounds.
          </p>
        </header>

        {/* Product Grid */}
        {displayedProducts.length > 0 ? (
          <>
            <div
              id="collection-products"
              className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
            >
              {displayedProducts.map((product, index) => (
                <div
                  key={product.id}
                  data-aos="fade-up"
                  data-aos-delay={(index % 4) * 80}
                  className="h-full min-w-0"
                >
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </div>
              ))}
            </div>

            {/* Load More Products */}
            <div className="mt-8 flex justify-center">
              {hasMoreProducts && (
                <div className="mx-auto flex w-full max-w-3xl items-center justify-center gap-5 sm:gap-10">
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    aria-controls="collection-products"
                    className="group relative inline-flex shrink-0 items-center gap-5 py-4 font-heading text-xs font-bold tracking-[0.14em] text-primary uppercase transition-colors duration-300 hover:text-secondary-dark sm:text-sm"
                  >
                    View More Products
                    <ArrowDown
                      size={20}
                      strokeWidth={1.5}
                      className="text-secondary-dark transition-transform duration-500 ease-out group-hover:translate-y-1"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-primary/15"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-[0.25] bg-linear-to-r from-secondary-dark via-secondary to-secondary-light transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="bg-surface rounded-2xl px-6 py-16 text-center">
            <p className="text-muted font-sans text-sm">
              No products are available at the moment.
            </p>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}
