"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  PackageSearch,
  FlaskConical,
  TrendingUp,
} from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

const availableProducts = products.filter(
  (product) => product.active !== false
);

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));

function ProductResult({ product, onClose }: { product: Product; onClose: () => void }) {
  const variants = product.variants || [];
  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const inStock =
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0);

  return (
    <Link
      href={`/products/${product.slug}`}
      onClick={onClose}
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-white p-2.5 transition-all duration-300 hover:border-primary/30 hover:bg-accent-light sm:gap-4"
    >
      {/* Product Image */}
      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-border bg-surface sm:size-14">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="56px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <FlaskConical
              size={24}
              strokeWidth={1.7}
              className="text-primary/40"
            />
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-sm font-semibold leading-snug text-primary transition-colors group-hover:text-primary sm:text-base">
          {product.name}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          {variant?.label && (
            <span className="rounded-md bg-accent px-2 py-0.5 font-sans text-xs font-medium text-primary">
              {variant.label}
            </span>
          )}

          <span
            className={`flex items-center gap-1.5 font-sans text-xs font-medium ${inStock ? "text-emerald-700" : "text-red-600"}`}
          >
            <span
              className={`size-1.5 rounded-full ${inStock ? "bg-emerald-500" : "bg-red-500"}`}
            />

            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>

      {/* Product Price and Arrow */}
      <div className="flex shrink-0 items-center gap-3">
        {variant?.price != null && (
          <span className="font-heading text-sm font-bold text-primary sm:text-base">
            {formatPrice(variant.price)}
          </span>
        )}

        <span className="hidden size-8 items-center justify-center rounded-full border border-border bg-white text-secondary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:flex">
          <ArrowUpRight size={17} strokeWidth={1.7} />
        </span>
      </div>
    </Link>
  );
}

export default function HeaderSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return [];

    return availableProducts
      .map((product) => {
        const name = product.name?.toLowerCase() || "";
        const slug = product.slug?.toLowerCase() || "";

        const searchableText = [
          product.name,
          product.slug,
          product.category,
          product.description,
          product.badge,
          ...(product.variants || []).map((variant) => variant.label),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!searchableText.includes(search)) return null;

        const score =
          name === search
            ? 100
            : name.startsWith(search)
              ? 80
              : name.includes(search)
                ? 60
                : slug.includes(search)
                  ? 40
                  : 20;

        return { ...product, searchScore: score };
      })
      .filter((result): result is Product & { searchScore: number } => result !== null)
      .sort((a, b) => b.searchScore - a.searchScore);
  }, [query]);

  const suggestedProducts = useMemo(() => {
    const featured = availableProducts.filter((product) =>
      /featured|best.?sell|popular/i.test(product.badge || "")
    );

    return (featured.length ? featured : availableProducts).slice(0, 2);
  }, []);

  const closeSearch = useCallback(() => {
    setQuery("");
    onClose?.();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const timeout = setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 100);

    return () => clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("[data-header-search-trigger]")) return;

      if (!panelRef.current?.contains(event.target)) {
        closeSearch();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSearch();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeSearch]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!searchResults.length) return;

    router.push(`/products/${searchResults[0].slug}`);
    closeSearch();
  };

  const hasQuery = Boolean(query.trim());

  const displayedProducts = hasQuery
    ? searchResults.slice(0, 3)
    : suggestedProducts;

  return (
    <div
      ref={panelRef}
      id="header-search"
      role="region"
      aria-label="Product search"
      aria-hidden={!open}
      inert={!open}
      className={`absolute top-full left-1/2 z-[100] mt-3 w-[calc(100%_-_24px)] max-w-[700px] -translate-x-1/2 rounded-3xl border border-border bg-white shadow-xl transition-all duration-300 ease-out ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"}`}
    >
      <div className="p-4 sm:p-5">
        {/* Search Header */}
        <header className="mb-4 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-primary sm:text-xl">
            <Search size={20} strokeWidth={1.7} className="text-primary" />
            Search Our Collection
          </h2>

          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-secondary transition-colors duration-300 hover:border-primary/20 hover:bg-accent hover:text-primary"
          >
            <X size={18} strokeWidth={1.7} />
          </button>
        </header>

        {/* Search Input */}
        <form onSubmit={handleSearch} role="search">
          <div className="flex items-center gap-2 rounded-full border border-border bg-accent-light p-1.5 pl-4 transition-all duration-300 focus-within:border-primary/50 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/10 sm:gap-3">
            <Search
              size={20}
              strokeWidth={1.8}
              className="shrink-0 text-primary"
            />

            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>

            <input
              ref={inputRef}
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-2 font-sans text-sm text-text outline-none placeholder:text-muted sm:text-base [&::-webkit-search-cancel-button]:hidden"
            />

            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent hover:text-primary"
              >
                <X size={16} strokeWidth={1.7} />
              </button>
            )}

            <button
              type="submit"
              disabled={!searchResults.length}
              aria-label="Open first matching product"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-white transition-colors duration-300 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight size={19} strokeWidth={1.8} />
            </button>
          </div>
        </form>

        {/* Search Results */}
        <section className="mt-4 border-t border-border pt-4">
          <header className="mb-3 flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-sans text-sm font-semibold text-primary">
              {hasQuery ? (
                <PackageSearch
                  size={17}
                  strokeWidth={1.7}
                  className="text-primary"
                />
              ) : (
                <TrendingUp
                  size={17}
                  strokeWidth={1.7}
                  className="text-primary"
                />
              )}

              {hasQuery ? "Search Results" : "Suggested Products"}
            </h3>

            {hasQuery && (
              <span
                aria-live="polite"
                className="font-sans text-xs font-medium text-muted"
              >
                {searchResults.length} Results
              </span>
            )}
          </header>

          {displayedProducts.length > 0 ? (
            <div className="space-y-2">
              {displayedProducts.map((product) => (
                <ProductResult
                  key={product.id}
                  product={product}
                  onClose={closeSearch}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-primary/20 bg-accent-light px-4 py-8 text-center">
              <PackageSearch
                size={32}
                strokeWidth={1.5}
                className="text-primary/60"
              />

              <h3 className="mt-3 font-heading text-lg font-semibold text-secondary">
                No Products Found
              </h3>

              <p className="mt-2 font-sans text-sm text-muted">
                Try another product name or strength.
              </p>

              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="mt-3 font-sans text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                Clear Search
              </button>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-4 flex justify-center border-t border-border pt-4">
          <Link
            href="/shop"
            onClick={closeSearch}
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-secondary transition-colors hover:text-primary"
          >
            View All Products
            <ArrowUpRight
              size={16}
              strokeWidth={1.7}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </footer>
      </div>
    </div>
  );
}
