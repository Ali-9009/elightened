"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  LockKeyhole,
  Trash2,
  Sparkles,
} from "lucide-react";

import { formatCartMoney, useCart } from "@/context/CartContext";
import CartLineItem from "@/components/cart/CartLineItem";
import FreeShippingProgress from "@/components/cart/FreeShippingProgress";
import PageHero from "@/components/PageHero";

function EmptyCart() {
  return (
    <div className="relative isolate flex min-h-80 flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-primary/20 bg-linear-to-br from-white via-surface to-accent-light px-5 py-10 text-center">
      <div className="flex size-20 items-center justify-center rounded-2xl border border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light text-secondary-light shadow-lg">
        <ShoppingBag size={35} strokeWidth={1.4} />
      </div>

      <h2 className="mt-6 font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        Your Cart Is Empty.
      </h2>

      <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
        Explore our research collection.
      </p>

      <Link href="/shop" className="btn-primary group mt-6">
        Explore Products
        <ArrowRight
          size={17}
          strokeWidth={1.7}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}

export default function CartPageClient() {
  const { items, itemCount, subtotal, hydrated, clearCart } = useCart();

  const hasItems = hydrated && items.length > 0;

  const bundleSavings = items.reduce((total, item) => {
    const packSize = Number(item.packSize) || 1;
    const unitPrice = Number(item.unitPrice);

    if (!Number.isFinite(unitPrice)) return total;

    const regularPackPrice = unitPrice * packSize;
    const packPrice = Number(item.price) || 0;

    return total + Math.max(0, regularPackPrice - packPrice) * item.quantity;
  }, 0);

  return (
    <main className="min-h-screen bg-surface">
      <PageHero
        breadcrumb="Shopping Cart"
        title="Your"
        highlight="Cart."
        description="Review your selected research compounds."
      />

      {/* Cart Content */}
      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-8">
            {/* Cart Products */}
            <section
              aria-label="Shopping cart items"
              className="min-w-0 overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-sm"
            >
              {/* Products Header */}
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 px-4 py-5 sm:px-6">
                <h2 className="flex items-center gap-3 font-heading text-lg font-bold tracking-tight text-primary sm:text-xl">
                  Selected Products
                  {hydrated && (
                    <span className="text-sm font-medium text-muted">
                      ({itemCount})
                    </span>
                  )}
                </h2>

                {hasItems && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition-colors duration-300 hover:border-red-200 hover:bg-red-100"
                  >
                    <Trash2 size={14} strokeWidth={1.7} />
                    Clear Cart
                  </button>
                )}
              </header>

              {/* Products */}
              <div className="p-3 sm:p-5">
                {!hydrated ? (
                  <div
                    role="status"
                    className="flex min-h-72 items-center justify-center gap-3 text-sm text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="size-5 animate-spin rounded-full border-2 border-primary/15 border-t-primary motion-reduce:animate-none"
                    />
                    Loading your cart...
                  </div>
                ) : hasItems ? (
                  <div className="min-w-0">
                    {items.map((item) => (
                      <CartLineItem key={item.key} item={item} />
                    ))}
                  </div>
                ) : (
                  <EmptyCart />
                )}
              </div>

              {/* Products Footer */}
              <div className="border-t border-primary/10 px-4 py-4 sm:px-6">
                <Link
                  href="/shop"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors duration-300 hover:text-secondary-dark"
                >
                  <ArrowLeft
                    size={17}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  Continue Shopping
                </Link>
              </div>
            </section>

            {/* Order Summary */}
            <aside
              aria-label="Order summary"
              className="min-w-0 lg:sticky lg:top-[calc(var(--header-offset,96px)+16px)]"
            >
              <div className="overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-[0_8px_35px_rgba(2,28,48,0.06)]">
                {/* Summary Header */}
                <header className="flex items-center justify-between gap-3 border-b border-secondary/30 px-5 py-5 sm:px-6">
                  <h2 className="font-heading text-xl font-bold tracking-tight text-primary">
                    Order Summary
                  </h2>

                  <ShoppingBag
                    size={23}
                    strokeWidth={1.6}
                    className="text-secondary-dark"
                    aria-hidden="true"
                  />
                </header>

                {/* Summary Body */}
                <div className="px-5 pt-5 sm:px-6">
                  {/* Free Shipping Progress */}
                  <FreeShippingProgress />

                  {/* Price Breakdown */}
                  <div className="mt-5 space-y-4 pb-6 text-sm">
                    {/* Subtotal */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-muted">Subtotal</span>

                      <span className="font-semibold tabular-nums text-primary">
                        {formatCartMoney(subtotal)}
                      </span>
                    </div>

                    {/* Bundle Savings */}
                    {bundleSavings > 0 && (
                      <div className="flex items-center justify-between gap-3 rounded-lg border border-secondary/25 bg-secondary/10 px-3 py-3">
                        <span className="flex items-center gap-2 text-xs font-semibold text-primary sm:text-sm">
                          <Sparkles
                            size={16}
                            strokeWidth={1.7}
                            className="text-secondary-dark"
                          />
                          Included Bundle Savings
                        </span>

                        <strong className="shrink-0 font-heading font-bold tabular-nums text-primary">
                          {formatCartMoney(bundleSavings)}
                        </strong>
                      </div>
                    )}

                    {/* Shipping */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-muted">Shipping</span>

                      <span className="text-right text-xs text-primary/75">
                        Calculated at checkout
                      </span>
                    </div>

                    {/* Taxes */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-muted">Taxes</span>

                      <span className="text-right text-xs text-primary/75">
                        Calculated at checkout
                      </span>
                    </div>
                  </div>
                </div>

                {/* Estimated Total */}
                <div className="relative isolate overflow-hidden border-y border-secondary/30 bg-linear-to-br from-primary-dark via-primary to-primary-light px-5 py-5 sm:px-6">
                  {/* Golden Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_right,var(--color-secondary)_0%,transparent_65%)] opacity-20"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base font-semibold text-white">
                      Estimated Total
                    </span>

                    <strong className="font-heading text-3xl font-extrabold tracking-tight tabular-nums text-secondary-light">
                      {formatCartMoney(subtotal)}
                    </strong>
                  </div>
                </div>

                {/* Checkout */}
                <div className="p-5 sm:p-6">
                  <Link
                    href={hasItems ? "/cart" : "/shop"}
                    className="btn-primary group w-full justify-center"
                  >
                    {hasItems ? "Proceed to Checkout" : "Explore Products"}

                    <ArrowRight
                      size={17}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
                    <LockKeyhole
                      size={14}
                      strokeWidth={1.7}
                      className="text-secondary-dark"
                    />
                    Research use only
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
