"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FloatingCart() {
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open shopping cart, ${cartCount} items`}
      title="View Cart"
      className="group fixed right-5 bottom-5 z-50 flex size-14 cursor-pointer items-center justify-center rounded-xl border border-secondary/60 bg-linear-to-br from-primary-light via-primary to-primary-dark text-white shadow-[0_5px_22px_rgba(2,28,48,0.25)] transition-all duration-500 hover:-translate-y-1 hover:border-secondary-light  active:scale-95 sm:right-7 sm:bottom-7 max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
    >
      {/* Cart Icon */}
      <ShoppingBag
        size={24}
        strokeWidth={1.7}
        className="relative z-10 text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
      />

      {/* Cart Count */}
      {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 z-20 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-primary-dark bg-linear-to-br from-secondary-light via-secondary to-secondary-dark px-1 font-sans text-[10px] font-extrabold text-primary-dark shadow-[0_2px_8px_rgba(221,165,32,0.3)]">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </button>
  );
}
