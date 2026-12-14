"use client";

import Image from "next/image";
import { Plus, ShoppingCart } from "lucide-react";
import { products } from "@/data/products";
import { formatCartMoney, useCart } from "@/context/CartContext";

export default function CartSuggestions() {
  const { items, addItem } = useCart();

  const inCart = new Set(items.map((item) => item.productId));

  const suggestions = products
    .filter((product) => product.active !== false && !inCart.has(product.id))
    .slice(0, 4);

  if (!suggestions.length) {
    return (
      <p className="px-1 py-3 text-xs leading-relaxed text-muted">
        Your selected research products will appear here.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {suggestions.map((product) => {
        const variant =
          product.variants?.[product.defaultVariant ?? 0] ||
          product.variants?.[0];

        if (!variant) return null;

        const available =
          variant.inStock !== false &&
          (variant.stock == null || variant.stock > 0);

        return (
          <article
            key={product.id}
            className="group relative overflow-hidden rounded-xl border border-primary/10 bg-white p-2.5 transition-all duration-300 hover:border-secondary/50 hover:shadow-[0_5px_18px_rgba(221,165,32,0.09)]"
          >
            {/* Product Information */}
            <div className="flex min-w-0 items-center gap-2.5">
              {/* Product Image */}
              <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-accent-light sm:size-[54px]">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="54px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <ShoppingCart size={20} className="text-primary/30" />
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 font-heading text-[11px] font-bold leading-tight text-primary sm:text-xs">
                  {product.name}
                </p>

                <p className="mt-1 text-[10px] font-medium text-muted">
                  {variant.label}
                </p>

                <p className="mt-1 font-heading text-xs font-extrabold text-primary">
                  {formatCartMoney(variant.price)}
                </p>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              type="button"
              disabled={!available}
              onClick={() => addItem(product, variant, 1)}
              className="btn-primary mt-2.5 h-9! w-full gap-1.5 rounded-full px-2! text-[11px] font-bold sm:h-9! sm:text-xs"
            >
            
              {available ? "Add to Cart" : "Unavailable"}
            </button>
          </article>
        );
      })}
    </div>
  );
}
