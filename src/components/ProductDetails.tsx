"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product, ProductVariant } from "@/data/products";
import {
  ArrowUpRight,
  FileCheck2,
  FlaskConical,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Package,
} from "lucide-react";

import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

import { useCart } from "@/context/CartContext";
import BestSeller from "./BestSeller";

const money = (value: number) => formatMoney(Number(value) || 0);

function Gallery({ product }: { product: Product }) {
  const images = useMemo(
    () => [
      ...new Set(
        [product.image, ...(product.gallery || [])].filter(
          (image): image is string => Boolean(image)
        )
      ),
    ],
    [product.image, product.gallery]
  );

  const [active, setActive] = useState(0);

  const current = images[active] || images[0];

  useEffect(() => {
    setActive(0);
  }, [product.slug]);

  return (
    <div className="w-full min-w-0">
      <div className="group relative h-[350px] w-full overflow-hidden rounded-2xl border border-primary/10 bg-accent-light sm:h-130 lg:h-160">
        {current ? (
          <Image
            key={current}
            src={current}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
            className="object-fill transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FlaskConical size={80} className="text-primary/25" />
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`relative h-[76px] w-[76px] overflow-hidden rounded-xl border-2 bg-accent-light transition-all duration-300 ${
                active === index
                  ? "border-secondary shadow-[0_3px_12px_rgba(221,165,32,0.12)]"
                  : "border-transparent hover:border-primary/30"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="76px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Strengths({
  variants,
  index,
  setIndex,
}: {
  variants: ProductVariant[];
  index: number;
  setIndex: (index: number) => void;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-heading md:text-lg text-md font-bold text-primary">
          Select Strength
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {variants.map((variant, i) => {
          const selected = i === index;
          const soldOut = variant.inStock === false;

          return (
            <button
              key={variant.id || i}
              type="button"
              disabled={soldOut}
              aria-pressed={selected}
              onClick={() => setIndex(i)}
              className={`inline-flex h-9 shrink-0 items-center justify-center rounded-full border px-3 text-xs font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-10 sm:px-4 sm:text-sm ${
                selected
                  ? "border-primary bg-linear-to-br from-primary-light to-primary-dark text-white shadow-sm"
                  : "border-primary/15 bg-white text-primary hover:border-secondary hover:bg-accent-light"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {variant.label}

              {soldOut && (
                <span className="ml-1.5 text-[10px] font-normal">
                  (Sold out)
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Packs({
  product,
  price,
  selectedPack,
  setSelectedPack,
  stock,
}: {
  product: Product;
  price: number;
  selectedPack: number;
  setSelectedPack: (size: number) => void;
  stock: number;
}) {
  return (
    <section aria-labelledby="packs-title">
      <div className="my-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="packs-title"
            className="font-heading md:text-lg text-md font-bold text-primary"
          >
            Bundle & Save
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-2 sm:gap-3">
        {PACK_OPTIONS.map((item) => {
          const selected = selectedPack === item.quantity;
          const unavailable = item.quantity > stock;
          const bottleCount = Math.min(item.quantity, 4);

          const packPrice = getPackPrice(
            price,
            item.quantity,
            item.discountPercent
          );

          return (
            <button
              key={item.quantity}
              type="button"
              disabled={unavailable}
              aria-pressed={selected}
              onClick={() => setSelectedPack(selected ? 1 : item.quantity)}
              className={`group relative flex min-w-0 flex-col items-center overflow-hidden rounded-xl border text-center transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                selected
                  ? "border-secondary bg-linear-to-b from-accent to-white ring-1 ring-secondary/40 shadow-[0_4px_16px_rgba(221,165,32,0.10)]"
                  : "border-border bg-white hover:border-secondary/60 hover:bg-accent-light"
              }`}
            >
              {/* Discount Header */}
              <div
                className={`flex min-h-8 w-full items-center justify-center gap-1 px-1 py-1.5 font-heading text-[9px] font-extrabold tracking-wide uppercase sm:text-xs ${
                  selected
                    ? "bg-linear-to-r from-secondary-dark via-secondary-light to-secondary text-primary"
                    : "bg-linear-to-r from-primary-dark via-primary-light to-primary-dark text-white"
                }`}
              >
                {item.discountPercent > 0
                  ? `Save ${item.discountPercent}%`
                  : "Standard"}
              </div>

              {/* Vial Composition */}
              <div className="relative mt-2 flex h-[58px] w-full items-center justify-center sm:h-[68px]">
                {Array.from({ length: bottleCount }).map((_, bottleIndex) => {
                  const offset = (bottleIndex - (bottleCount - 1) / 2) * 12;

                  return (
                    <span
                      key={bottleIndex}
                      className="absolute bottom-0 h-full w-[27px] transition-transform duration-300 group-hover:-translate-y-1 sm:w-[34px]"
                      style={{
                        left: `calc(50% + ${offset}px)`,
                        transform: "translateX(-50%)",
                        zIndex: bottleCount - bottleIndex,
                      }}
                    >
                      <Image
                        src="/assets-e/pack.png"
                        alt=""
                        fill
                        sizes="34px"
                        className="object-contain object-bottom"
                      />
                    </span>
                  );
                })}
              </div>

              {/* Pack Details */}
              <div className="w-full px-1.5 pt-2 pb-3">
                <span className="block font-heading text-xs font-extrabold text-primary sm:text-sm">
                  {item.label}
                </span>

                <span className="mt-1 block font-heading text-sm font-extrabold tracking-tight text-primary sm:text-lg">
                  {formatMoney(packPrice)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Quantity({
  value,
  onChange,
  max = 99,
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
}) {
  return (
    <div className="flex h-10 w-[100px] shrink-0 items-center justify-between rounded-full border border-primary/20 bg-accent-light px-1 sm:h-13 sm:w-[112px]">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        className="grid size-7 shrink-0 place-items-center rounded-full text-primary transition-colors duration-300 enabled:hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-30 sm:size-8"
      >
        <Minus size={14} />
      </button>

      <span className="font-heading text-[13px] font-semibold text-primary tabular-nums">
        {value}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="grid size-7 shrink-0 place-items-center rounded-full text-primary transition-colors duration-300 enabled:hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-30 sm:size-8"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

function ProductInformation({
  product,
  specificationRows,
}: {
  product: Product;
  specificationRows: { label: string; value: string }[];
}) {
  const [activeTab, setActiveTab] = useState<
    "record" | "storage" | "documentation"
  >("record");

  const recordRows = [
    { label: "PRODUCT", value: product.name },
    { label: "CATEGORY", value: "Research Compounds" },
    ...specificationRows
      .filter((row) =>
        [
          "CAS Number",
          "Molecular Weight",
          "Molecular Formula",
          "Strengths",
        ].includes(row.label)
      )
      .map((row) => ({
        label: row.label.toUpperCase(),
        value: row.value,
      })),
  ];

  const storageRows = specificationRows
    .filter((row) => ["Form", "Container", "Intended Use"].includes(row.label))
    .map((row) => ({
      label: row.label.toUpperCase(),
      value: row.value,
    }));

  const tabs = [
    { id: "record" as const, label: "Product Record", icon: FlaskConical },
    { id: "storage" as const, label: "Storage & Handling", icon: Package },
    { id: "documentation" as const, label: "Documentation", icon: FileCheck2 },
  ];

  const hasCertificate = Boolean(product.coa);

  const activeTabDetails = {
    record: {
      title: "Product Record",
      subtitle: "Product identification and specifications",
      icon: FlaskConical,
    },
    storage: {
      title: "Storage & Handling",
      subtitle: "Product form and handling information",
      icon: Package,
    },
    documentation: {
      title: "Documentation",
      subtitle: "Laboratory records and certificates",
      icon: FileCheck2,
    },
  };

  const details = activeTabDetails[activeTab];
  const DetailIcon = details.icon;

  return (
    <section
      aria-label="Product information and certificates"
      className="mt-8 border-t border-primary/10 pt-9 sm:mt-16 sm:pt-10"
    >
      <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        {/* LEFT COLUMN */}
        <div className="min-w-0">
          {/* Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Product information"
            className="mb-5 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
          >
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border px-3 py-2 font-heading text-[11px] font-bold whitespace-nowrap transition-all duration-300 sm:min-h-11 sm:px-4 sm:text-sm ${
                  activeTab === id
                    ? "border-primary bg-primary text-white shadow-[0_5px_16px_rgba(2,28,48,0.15)]"
                    : "border-primary/15 bg-white text-primary hover:border-secondary hover:bg-accent-light"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Active Tab Content */}
          <div
            role="tabpanel"
            className="overflow-hidden rounded-[20px] border border-primary/10 bg-white"
          >
            {/* Card Header */}
            <div className="flex items-center gap-3 px-5 pt-6 pb-4 sm:px-7">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-accent-light text-primary">
                <DetailIcon size={22} strokeWidth={1.6} />
              </span>

              <div className="min-w-0">
                <h3 className="font-heading text-lg font-bold tracking-tight text-primary sm:text-xl">
                  {details.title}
                </h3>
                {activeTab !== "documentation" && (
                  <p className="mt-0.5 text-sm text-muted">
                    {details.subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="mx-5 border-t border-primary/10 sm:mx-7" />

            {/* Product Record */}
            {activeTab === "record" && (
              <div className="px-5 pb-4 sm:px-7">
                {recordRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex min-h-[49px] items-center justify-between gap-3 border-b border-primary/10 py-3 last:border-0"
                  >
                    <span className="text-sm font-medium tracking-wide text-muted sm:text-md">
                      {row.label}
                    </span>

                    <span className="text-right text-sm font-bold text-primary sm:text-md">
                      {row.value || "—"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Storage & Handling */}
            {activeTab === "storage" && (
              <div className="px-5 pb-4 sm:px-7">
                {storageRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex min-h-[49px] items-center justify-between gap-3 border-b border-primary/10 py-3 last:border-0"
                  >
                    <span className="text-sm font-medium tracking-wide text-muted sm:text-md">
                      {row.label}
                    </span>

                    <span className="text-right text-sm font-bold text-primary sm:text-md">
                      {row.value || "—"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Documentation */}
            {activeTab === "documentation" && (
              <div className="px-5 pt-3 pb-7 sm:px-7 sm:pb-8">
                <p className="max-w-lg text-md leading-[1.8] text-muted">
                  View available batch-specific certificates and analytical
                  results in the certificate archive.
                </p>

                <Link
                  href="/coa"
                  className="group mt-5 inline-flex items-center gap-2 font-heading text-sm font-bold text-primary transition-colors duration-300 hover:text-secondary-dark"
                >
                  View Certificate Archive
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            )}
          </div>

          {/* Research Use & Safety */}
          <details className="group mt-4 overflow-hidden rounded-2xl border border-primary/10 bg-white">
            <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 marker:hidden sm:px-6 [&::-webkit-details-marker]:hidden">
              <span className="font-heading text-sm font-semibold text-primary sm:text-base">
                Research Use & Safety
              </span>

              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-light text-primary transition-transform duration-300 group-open:rotate-180">
                <ChevronDown size={17} strokeWidth={1.7} />
              </span>
            </summary>

            <div className="border-t border-primary/10 px-5 py-5 sm:px-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-primary"
                  strokeWidth={1.6}
                />

                <div>
                  <h4 className="font-heading text-sm font-bold text-primary">
                    For Research Use Only
                  </h4>

                  <p className="mt-2 text-xs leading-[1.8] text-muted sm:text-sm">
                    This product is supplied exclusively for appropriate
                    laboratory and in-vitro research activities.
                  </p>

                  <p className="mt-2 text-xs leading-[1.8] text-muted sm:text-sm">
                    Not intended for human consumption, clinical administration,
                    veterinary use, or diagnostic or therapeutic purposes.
                  </p>
                </div>
              </div>
            </div>
          </details>
        </div>

        {/* RIGHT COLUMN — CERTIFICATES */}
        <section
          aria-labelledby="coa-heading"
          className="min-w-0 overflow-hidden rounded-[20px] border border-primary/10 bg-white"
        >
          {/* Certificate Header */}
          <div className="flex items-center justify-between gap-3 px-5 pt-6 pb-5 sm:px-6">
            <div className="min-w-0">
              <h3
                id="coa-heading"
                className="font-heading text-lg font-bold tracking-tight text-primary sm:text-xl"
              >
                Certificates of Analysis
              </h3>

              <p className="mt-1 text-sm text-muted">{product.name}</p>
            </div>
          </div>

          {/* COA Table */}
          <div className="px-4 pb-5 sm:px-5">
            <div className="overflow-hidden rounded-xl border border-primary/10">
              <div className="grid grid-cols-[1.5fr_0.65fr_0.65fr_1.1fr_0.7fr] items-center gap-1 bg-[#EDF3F6] px-3 py-4 sm:px-4">
                {["LOT", "ASSAYED", "PURITY", "LABORATORY", "FILE"].map(
                  (heading) => (
                    <span
                      key={heading}
                      className="text-sm font-semibold text-primary sm:text-md"
                    >
                      {heading}
                    </span>
                  )
                )}
              </div>

              <div className="grid min-h-[62px] grid-cols-[1.5fr_0.65fr_0.65fr_1.1fr_0.7fr] items-center gap-1 border-t border-primary/10 px-3 py-3 sm:px-4">
                {hasCertificate ? (
                  <>
                    <span className="text-[10px] font-bold text-primary sm:text-xs">
                      Product Certificate
                    </span>

                    <span className="text-xs text-muted">—</span>
                    <span className="text-xs text-muted">—</span>
                    <span className="text-xs text-muted">—</span>

                    <a
                      href={product.coa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-primary px-2 py-2 text-[9px] font-bold text-white transition-colors hover:bg-primary-light sm:px-3 sm:text-xs"
                    >
                      View
                      <ArrowUpRight size={12} />
                    </a>
                  </>
                ) : (
                  <span className="col-span-5 py-2 text-sm text-muted">
                    No certificate currently listed.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Certificate Note */}
          <div className="flex items-start gap-3 border-t border-primary/10 px-5 py-4 sm:px-6">
            <ShieldCheck
              size={18}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-primary"
            />

            <p className="text-sm leading-[1.7] text-muted">
              Review each certificate for its specific analytical information.
              Missing values are not presented as verified results.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}

export default function ProductDetails({ product }: { product: Product }) {
  const variants = product.variants || [];

  const [variantIndex, setVariantIndex] = useState(product.defaultVariant ?? 0);

  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  const addToCartRef = useRef<HTMLButtonElement>(null);
  const [showStickyCart, setShowStickyCart] = useState(false);

  useEffect(() => {
    const button = addToCartRef.current;
    if (!button) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const passedButton = entry.boundingClientRect.bottom <= 0;
        setShowStickyCart(!entry.isIntersecting && passedButton);
      },
      { threshold: 0 }
    );

    observer.observe(button);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sticky-cart-offset",
      showStickyCart ? "70px" : "0px"
    );

    return () => {
      document.documentElement.style.removeProperty("--sticky-cart-offset");
    };
  }, [showStickyCart]);

  const { addItem } = useCart();

  useEffect(() => {
    setVariantIndex(product.defaultVariant ?? 0);
    setSelectedPack(1);
    setQuantity(1);
    setCartMessage("");
  }, [product.slug, product.defaultVariant]);

  useEffect(() => {
    if (!cartMessage) return;

    const id = setTimeout(() => setCartMessage(""), 3500);

    return () => clearTimeout(id);
  }, [cartMessage]);

  const variant = variants[variantIndex] || variants[0];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const unitPrice = Number(variant?.price ?? 0);
  const hasPrice = variant?.price != null && Number.isFinite(unitPrice);

  const bundleActive = Boolean(pack && quantity >= packSize);
  const discountPercent = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discountPercent) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const totalBottles = quantity;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const maxQuantity = Math.min(99, stock);

  const canAdd =
    hasPrice &&
    variant?.inStock !== false &&
    quantity >= 1 &&
    quantity <= maxQuantity;

  // Existing product-specific specification values retained.
  const specifications = {
    casNumber: product.specifications?.casNumber ?? "137525-51-0",

    molecularWeight: product.specifications?.molecularWeight ?? "1419.5 g/mol",

    molecularFormula:
      product.specifications?.molecularFormula ?? "C62H98N16O22",

    strengths: product.specifications?.strengths ?? variant?.label ?? "10 MG",

    form: product.specifications?.form ?? "Lyophilised powder",

    container: product.specifications?.container ?? "Sealed glass vial",

    intendedUse:
      product.specifications?.intendedUse ?? "In-vitro research only",
  };

  const specificationRows = [
    {
      label: "CAS Number",
      value: specifications.casNumber,
    },
    {
      label: "Molecular Weight",
      value: specifications.molecularWeight,
    },
    {
      label: "Molecular Formula",
      value: specifications.molecularFormula,
    },
    {
      label: "Strengths",
      value: specifications.strengths,
    },
    {
      label: "Form",
      value: specifications.form,
    },
    {
      label: "Container",
      value: specifications.container,
    },
    {
      label: "Intended Use",
      value: specifications.intendedUse,
    },
  ];

  const changeVariant = (index: number) => {
    setVariantIndex(index);
    setQuantity(selectedPack ?? 1);
  };

  const changePack = (size: number) => {
    setSelectedPack(size);
    setQuantity(size ?? 1);
  };

  const handleAddToCart = () => {
    if (!variant || !canAdd) {
      setCartMessage("Selected quantity is unavailable.");
      return;
    }

    try {
      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      setCartMessage("");
    } catch (error) {
      setCartMessage(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
        <div className="mx-auto max-w-7xl">
          {/* MAIN PDP GRID */}
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
            {/* Sticky Product Gallery */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <Gallery product={product} />
            </div>

            {/* Product Information & Purchase */}
            <div className="min-w-0">
              <header>
                <h1 className="font-heading text-[clamp(28px,3.2vw,45px)] font-semibold leading-[1.12] pb-2 text-primary">
                  {product.name}
                </h1>
              </header>

              {/* Product Badges */}
              <div className="mt-3 flex flex-nowrap items-center gap-1.5 sm:flex-wrap sm:gap-2">
                {[
                  {
                    icon: FlaskConical,
                    label: "PURITY ≥99%",
                    style:
                      "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
                  },
                  {
                    icon: FileCheck2,
                    label: "Lot-linked COA",
                    style:
                      "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Research use only",
                    style:
                      "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
                  },
                ].map(({ icon: Icon, label, style }) => (
                  <span
                    key={label}
                    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-2 py-1.5 font-sans text-[11px] font-semibold whitespace-nowrap shadow-sm transition-colors duration-300 sm:px-3.5 sm:py-2 sm:text-[12px] ${style}`}
                  >
                    <Icon
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="hidden shrink-0 sm:block"
                    />

                    {label}
                  </span>
                ))}
              </div>

              {/* 5X Testing Badge */}
              <Link
                href="/coa"
                className="group mx-auto mt-5 inline-flex items-center gap-3 rounded-xl border border-secondary/30 bg-linear-to-br from-white via-accent-light to-accent px-4 py-2.5 shadow-[0_4px_20px_rgba(221,165,32,0.08)] transition-all duration-300 hover:border-secondary hover:shadow-[0_6px_25px_rgba(221,165,32,0.16)] lg:mx-0"
              >
                <span className="bg-linear-to-br from-secondary-dark via-secondary to-secondary-dark bg-clip-text font-heading text-3xl font-extrabold leading-none tracking-tight text-transparent sm:text-4xl">
                  5X
                </span>

                <span className="h-9 w-px bg-linear-to-b from-transparent via-secondary/40 to-transparent" />

                <span className="text-left">
                  <span className="block font-heading text-sm font-bold tracking-[0.12em] text-primary uppercase">
                    Testing
                  </span>

                  <span className="mt-0.5 block font-sans text-[11px] font-medium text-muted">
                    For all batches
                  </span>
                </span>
              </Link>

              {/* Strength and Price */}
              <div className="flex w-full items-end justify-between gap-4 border-primary/10 pt-5">
                <div className="min-w-0 flex-1">
                  <Strengths
                    variants={variants}
                    index={variantIndex}
                    setIndex={changeVariant}
                  />
                </div>

                <p className="font-heading shrink-0 pb-1 text-right text-[clamp(20px,2vw,28px)] leading-none font-semibold tracking-tight whitespace-nowrap text-primary tabular-nums">
                  {hasPrice ? money(totalPrice) : "Unavailable"}
                </p>
              </div>

              {/* Bundle Options */}
              <Packs
                product={product}
                price={unitPrice}
                selectedPack={selectedPack}
                setSelectedPack={changePack}
                stock={variant?.inStock === false ? 0 : stock}
              />

              {/* Purchase Actions */}
              <div className="mt-6">
                <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
                  <div className="shrink-0">
                    <Quantity
                      value={quantity}
                      onChange={setQuantity}
                      max={maxQuantity}
                    />
                  </div>

                  <button
                    ref={addToCartRef}
                    type="button"
                    disabled={!canAdd}
                    onClick={handleAddToCart}
                    className="btn-primary h-10 min-w-0 flex-1 gap-2 px-3 text-[12px] sm:h-[52px] sm:gap-3 sm:px-5 sm:text-[13px]"
                  >
                    <ShoppingBag
                      size={17}
                      strokeWidth={1.8}
                      className="shrink-0"
                    />

                    <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

                    {canAdd && (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-4 w-px shrink-0 bg-secondary/20"
                        />

                        <span className="font-bold tabular-nums">
                          {money(totalPrice)}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {cartMessage && (
                  <p
                    role="status"
                    className="mt-3 rounded-xl border border-primary/10 bg-accent-light px-4 py-3 font-sans text-[12px] font-semibold text-primary"
                  >
                    {cartMessage}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* FULL-WIDTH PRODUCT DOCUMENTATION */}
          <ProductInformation
            product={product}
            specificationRows={specificationRows}
          />
        </div>
      </section>

      {/* Best Sellers */}
      <BestSeller
        currentProduct={product}
        title="Research"
        highlight="Compounds"
        description="Explore more compounds for your research."
      />

      {/* Mobile Sticky Cart */}
      <div
        data-sticky-cart={showStickyCart ? "visible" : "hidden"}
        className={`border-primary/10 fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] shadow-[0_-8px_30px_rgba(1,17,59,0.08)] backdrop-blur-xl transition-all duration-300 lg:hidden ${
          showStickyCart
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
        inert={!showStickyCart}
      >
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-muted truncate font-sans text-[11px]">
              {variant?.label} · {totalBottles} bottles
            </p>

            <p className="font-heading text-secondary text-xl">
              {hasPrice ? money(totalPrice) : "Unavailable"}
            </p>
          </div>

          <button
            type="button"
            disabled={!canAdd}
            onClick={handleAddToCart}
            className="btn-primary h-12 shrink-0 gap-2 px-4 text-xs sm:h-12 sm:gap-3 sm:px-5"
          >
            <ShoppingBag size={17} strokeWidth={1.8} className="shrink-0" />

            <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

            {canAdd && (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-px shrink-0 bg-secondary/20"
                />

                <span className="font-bold tabular-nums">
                  {money(totalPrice)}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
