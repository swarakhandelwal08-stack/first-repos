"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { useWishlistStore } from "@/lib/store/wishlist";
import { allProducts } from "@/lib/data/products";

export function WishlistPageClient() {
  const productIds = useWishlistStore((s) => s.productIds);
  const items = allProducts.filter((p) => productIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <h1 className="font-serif-display text-3xl text-brown">Wishlist</h1>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center py-16 text-center">
          <p className="text-sm text-brown-soft">Nothing saved yet. Tap the heart on any product to add it here.</p>
          <Link
            href="/shop"
            className="mt-6 rounded-full bg-brown px-8 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
          >
            Browse Candles
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
