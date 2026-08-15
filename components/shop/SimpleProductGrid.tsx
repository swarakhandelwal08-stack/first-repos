"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { startingPrice } from "@/lib/data/products";
import type { Product } from "@/lib/types";

type SortValue = "featured" | "price-asc" | "price-desc" | "newest";

export function SimpleProductGrid({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortValue>("featured");

  const list = useMemo(() => {
    let result = products.filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()));
    result = [...result].sort((a, b) => {
      if (sortBy === "price-asc") return startingPrice(a) - startingPrice(b);
      if (sortBy === "price-desc") return startingPrice(b) - startingPrice(a);
      if (sortBy === "newest") return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
      return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0);
    });
    return result;
  }, [products, search, sortBy]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search this collection…"
          aria-label="Search products"
          className="rounded-full border border-line bg-paper px-4 py-2.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none"
        />
        <label className="sr-only" htmlFor="grid-sort">
          Sort by
        </label>
        <select
          id="grid-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortValue)}
          className="rounded-full border border-line bg-paper px-4 py-2.5 text-sm text-brown focus:border-brown focus:outline-none"
        >
          <option value="featured">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <p className="mb-6 text-xs text-brown-faint">
        {list.length} {list.length === 1 ? "product" : "products"}
      </p>

      {list.length === 0 ? (
        <p className="py-16 text-center text-sm text-brown-soft">Nothing matches that search.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
