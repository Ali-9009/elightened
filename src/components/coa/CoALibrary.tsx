"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  X,
  ArrowUpRight,
  FileCheck2,
  FileSearch,
  FlaskConical,
} from "lucide-react";

import { products } from "@/data/products";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

const catalog = products
  .filter((product) => product.active !== false)
  .flatMap((product, productIndex) =>
    (product.variants?.length ? product.variants : [null]).map(
      (variant, variantIndex) => ({
        key: `${product.slug}-${variant?.id ?? variantIndex}`,
        product,
        variant,
        record: {
          lot: `DEMO-${String(productIndex + 1).padStart(3, "0")}-${variantIndex + 1}`,
          purity: ["99.2%", "99.5%", "99.7%", "99.4%"][productIndex % 4],
          testDate: "Dec 01, 2026",
          laboratory: "Sample Laboratory",
          demo: true,
          pdfUrl: "/coa/sample-coa.pdf",
        },
      })
    )
  );

const categories = [
  ...new Set(
    catalog
      .map(({ product }) => product.category)
      .filter((category): category is string => Boolean(category))
  ),
];

function CertificateCard({ item }: { item: (typeof catalog)[number] }) {
  const { product, variant, record } = item;

  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-2xl border border-primary/15 bg-white shadow-sm transition-all duration-300 hover:border-secondary hover:shadow-[0_8px_30px_rgba(221,165,32,0.12)] motion-safe:hover:-translate-y-1">
      {/* Product Header */}
      <div className="relative isolate overflow-hidden rounded-t-2xl bg-linear-to-br from-primary-dark via-primary to-primary-light p-4 sm:p-5">
        {/* Ambient Gold Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_100%,var(--color-secondary)_0%,transparent_65%)] opacity-[0.12]"
        />

        <div className="flex items-center justify-between gap-4">
          {/* Product Information */}
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-secondary-light sm:text-xs">
              <FileCheck2 size={14} strokeWidth={1.7} />
              Sample Analytical Report
            </span>

            <Link href={`/products/${product.slug}`} className="mt-2 block">
              <h3 className="font-heading text-lg font-bold leading-snug tracking-tight text-white transition-colors hover:text-secondary-light sm:text-xl">
                {product.name}
              </h3>
            </Link>

            {variant?.label && (
              <span className="mt-2 inline-flex rounded-md border border-secondary/40 bg-secondary/10 px-2.5 py-1 text-xs font-semibold text-secondary-light">
                {variant.label}
              </span>
            )}
          </div>

          {/* Product Image */}
          <Link
            href={`/products/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="relative size-[86px] shrink-0 overflow-hidden rounded-xl border border-white/20 bg-white shadow-lg sm:size-[100px]"
          >
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="100px"
                className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            ) : (
              <div className="flex size-full items-center justify-center">
                <FlaskConical
                  size={32}
                  strokeWidth={1.5}
                  className="text-primary/60"
                />
              </div>
            )}
          </Link>
        </div>

        {/* Golden Border */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-secondary-light to-transparent"
        />
      </div>

      {/* Certificate Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Record Status */}
        <div className="flex items-center justify-between gap-3">
          <span className="font-heading text-sm font-bold text-primary">
            Certificate of Analysis
          </span>

          <span className="shrink-0 rounded-md border border-secondary/30 bg-secondary/10 px-2 py-1 text-[10px] font-bold text-primary-dark">
            Demo Record
          </span>
        </div>

        {/* Batch Number */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-primary/10 bg-surface px-3 py-3">
          <span className="text-xs font-medium text-muted">Sample Batch</span>

          <span className="font-mono text-xs font-semibold tracking-wide text-primary">
            {record.lot}
          </span>
        </div>

        {/* Analytical Details */}
        <dl className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-primary/10">
          {/* Purity */}
          <div className="border-r border-primary/10 p-3">
            <dt className="text-xs font-medium text-muted">Example Purity</dt>

            <dd className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-primary">
              {record.purity}
            </dd>
          </div>

          {/* Test Date */}
          <div className="flex flex-col justify-center p-3">
            <dt className="text-xs font-medium text-muted">
              Example Test Date
            </dt>

            <dd className="mt-1.5 font-heading text-sm font-bold text-primary">
              {record.testDate}
            </dd>
          </div>

          {/* Laboratory */}
          <div className="col-span-2 flex items-center justify-between gap-3 border-t border-primary/10 bg-accent-light/50 px-3 py-3">
            <dt className="text-xs font-medium text-muted">Laboratory</dt>

            <dd className="text-right font-heading text-xs font-bold text-primary sm:text-sm">
              {record.laboratory}
            </dd>
          </div>
        </dl>

        {/* Card Footer */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-[11px] font-medium text-muted">
            Illustrative data only
          </span>

          <Link
            href={`/products/${product.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors duration-300 hover:text-secondary-dark"
          >
            View Product
            <ArrowUpRight
              size={15}
              strokeWidth={1.8}
              className="transition-transform duration-300 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function CoALibrary({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return catalog.filter(({ product, variant, record }) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesQuery = [
        product.name,
        product.category,
        variant?.label,
        record.lot,
        record.laboratory,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <main className="min-h-screen bg-surface">
      <PageHero
        breadcrumb="COA Library"
        title="Research"
        highlight="Documentation."
        description="Browse analytical report samples."
      />

      <section
        aria-labelledby="coa-library-heading"
        className="relative isolate px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
      >
        <div className="mx-auto max-w-7xl">
          <h2 id="coa-library-heading" className="sr-only">
            Certificate Library
          </h2>

          {/* Search and Filter Bar */}
          <div className="relative z-30 rounded-2xl border border-primary/10 bg-white p-3 shadow-sm sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Search */}
              <div className="relative w-full sm:max-w-[460px]">
                <Search
                  size={19}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary"
                />

                <label htmlFor="coa-search" className="sr-only">
                  Search certificates
                </label>

                <input
                  id="coa-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search product or batch number..."
                  className="h-12 w-full rounded-xl border border-primary/20 bg-white pr-10 pl-12 font-sans text-sm font-medium text-primary-dark outline-none transition-all duration-300 placeholder:text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/15 [&::-webkit-search-cancel-button]:hidden"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors hover:bg-secondary/10 hover:text-primary"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <CustomSelect
                id="coa-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                placeholder="All Categories"
                className="w-full sm:w-[240px]"
                triggerClassName="h-12!"
                options={[
                  { value: "all", label: "All Categories" },
                  ...categories.map((name) => ({
                    value: name,
                    label: name,
                  })),
                ]}
              />
            </div>
          </div>

          {/* Results Information */}
          <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="font-sans text-sm text-muted">
              Showing{" "}
              <strong className="font-bold text-primary">
                {filtered.length}
              </strong>{" "}
              sample records
            </p>

            {(query || category !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-primary/15 bg-white px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-secondary hover:bg-secondary/10"
              >
                <X size={14} />
                Clear Filters
              </button>
            )}
          </div>

          {/* Certificate Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {filtered.map((item) => (
                <CertificateCard key={item.key} item={item} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-primary/10 bg-white px-5 py-10 text-center">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/5 text-primary">
                <FileSearch size={32} strokeWidth={1.5} />
              </span>

              <h3 className="mt-5 font-heading text-xl font-bold text-primary">
                No Records Found
              </h3>

              <p className="mt-2 text-sm text-muted">
                Try another product name or batch number.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary mt-5"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Documentation Notice */}
          <aside className="relative isolate mt-8 overflow-hidden rounded-2xl border border-secondary/25 bg-linear-to-r from-primary-dark via-primary to-primary-light p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_right,var(--color-secondary)_0%,transparent_50%)] opacity-10"
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary-light">
                <FileCheck2 size={25} strokeWidth={1.7} />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-lg font-bold text-white">
                  Research Documentation
                </h3>

                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-white/75">
                  These sample records are for demonstration only and do not
                  represent actual laboratory results. Authentic certificates
                  must correspond to their specific product and batch.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 self-start text-sm font-bold text-secondary-light transition-colors hover:text-white sm:self-center"
              >
                Contact Us
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
