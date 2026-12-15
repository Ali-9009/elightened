"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import ProductCard from "../ProductCard";
import QuickView from "../QuickView";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

const catalog = products.filter((product) => product.active !== false);

const getProductPrice = (product: Product) => {
  const price = Number(product.variants?.[product.defaultVariant ?? 0]?.price);

  return Number.isFinite(price) ? price : null;
};

export default function ShopClient({
  initialSearch = "",
}: {
  initialSearch?: string;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("featured");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    const result = catalog.filter((product) => {
      if (!term) return true;

      const searchableText = [
        product.name,
        product.slug,
        product.category,
        product.description,
        ...(product.variants ?? []).map((variant) => variant.label),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(term);
    });

    switch (sort) {
      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));

      case "price-low":
        return result.sort(
          (a, b) =>
            (getProductPrice(a) ?? Infinity) - (getProductPrice(b) ?? Infinity)
        );

      case "price-high":
        return result.sort(
          (a, b) =>
            (getProductPrice(b) ?? -Infinity) -
            (getProductPrice(a) ?? -Infinity)
        );

      default:
        return result;
    }
  }, [search, sort]);

  return (
    <main className="min-h-screen bg-surface">
      <PageHero
        breadcrumb="Shop"
        title="Research"
        highlight="Compounds."
        description="Explore our peptide collection."
      />

      <section
        id="shop-products"
        aria-label="Shop products"
        className="relative px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="mx-auto max-w-7xl">
          {/* Search & Sort Panel */}
          <div className="relative z-30 rounded-2xl border border-primary/15 bg-white p-3 shadow-sm sm:p-4">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Search */}
              <div className="relative w-full min-w-0 sm:flex-1 lg:max-w-[460px]">
                <Search
                  size={19}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary"
                />

                <label htmlFor="shop-search" className="sr-only">
                  Search products
                </label>

                <input
                  id="shop-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search research compounds..."
                  className="h-12 w-full min-w-0 rounded-xl border border-primary/20 bg-white pr-10 pl-12 font-sans text-sm font-medium text-primary-dark outline-none transition-all duration-300 placeholder:text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/15 [&::-webkit-search-cancel-button]:hidden"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors duration-300 hover:bg-secondary/10 hover:text-primary"
                  >
                    <X size={16} strokeWidth={1.8} />
                  </button>
                )}
              </div>

              {/* Sort */}
              <CustomSelect
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                placeholder="Sort products"
                className="w-full sm:w-[220px] sm:shrink-0"
                triggerClassName="h-12!"
                options={[
                  { value: "featured", label: "Featured" },
                  { value: "name", label: "Name A–Z" },
                  { value: "price-low", label: "Price: Low to High" },
                  { value: "price-high", label: "Price: High to Low" },
                ]}
              />
            </div>
          </div>

          {/* Results Information */}
          <div className="mt-5 mb-5 flex items-center justify-between gap-3">
            <p
              aria-live="polite"
              className="font-sans text-xs font-medium text-muted sm:text-sm"
            >
              Showing{" "}
              <strong className="font-bold text-primary">
                {filteredProducts.length}
              </strong>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>

            {(search || sort !== "featured") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSort("featured");
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/15 bg-white px-3 py-1.5 text-xs font-semibold text-primary transition-colors duration-300 hover:border-secondary hover:bg-secondary/10"
              >
                <X size={14} />
                Clear Filters
              </button>
            )}
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-primary/10 bg-white px-5 py-10 text-center">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-linear-to-br from-accent-light to-accent text-primary">
                <Search size={29} strokeWidth={1.5} />
              </div>

              <h2 className="mt-5 font-heading text-xl font-bold tracking-tight text-primary sm:text-2xl">
                No Matching Products
              </h2>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                Try searching for another product or strength.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSort("featured");
                }}
                className="btn-primary mt-5"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Research Disclaimer */}
          <aside className="relative mt-10 overflow-hidden rounded-xl border border-secondary/20 bg-white px-5 py-4 sm:px-6">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[3px] bg-linear-to-b from-secondary-light via-secondary to-secondary-dark"
            />

            <p className="font-sans text-xs leading-relaxed text-muted sm:text-sm">
              <strong className="font-semibold text-primary">
                Research Use Only.
              </strong>{" "}
              All products are intended for scientific and laboratory research
              only. Not for human or veterinary use.
            </p>
          </aside>
        </div>
      </section>

      {/* Quick View */}
      {quickViewProduct && (
        <QuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </main>
  );
}
