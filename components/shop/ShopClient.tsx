"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { collections as productCollections, occasionCollections } from "@/lib/data/collections";
import { fragranceFamilies, fragrancesByFamily } from "@/lib/data/fragrances";
import { startingPrice } from "@/lib/data/products";
import type { Product, ProductType } from "@/lib/types";

const typeOptions: { value: ProductType; label: string }[] = [
  { value: "molded", label: "Molded" },
  { value: "jar", label: "Jar" },
  { value: "sand-wax", label: "Sand Wax" },
  { value: "soy-wax", label: "Soy Wax" },
  { value: "tea-light", label: "Tea Light" },
  { value: "diya", label: "Diya" },
  { value: "oil", label: "Oil" },
];

const priceBuckets = [
  { value: "all", label: "Any Price" },
  { value: "0-500", label: "Under ₹500" },
  { value: "500-1000", label: "₹500 – ₹1,000" },
  { value: "1000-plus", label: "₹1,000+" },
];

type SortValue = "featured" | "price-asc" | "price-desc" | "newest";

export function ShopClient({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [collection, setCollection] = useState("all");
  const [type, setType] = useState<"all" | ProductType>("all");
  const [family, setFamily] = useState("all");
  const [size, setSize] = useState("all");
  const [price, setPrice] = useState("all");
  const [occasion, setOccasion] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortValue>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [lightsOn, setLightsOn] = useState(false);

  const sizeOptions = useMemo(() => {
    const labels = new Set<string>();
    products.forEach((p) => p.sizes?.forEach((s) => labels.add(s.label)));
    return Array.from(labels);
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.trim().toLowerCase())) return false;
      if (collection !== "all" && !p.collections.includes(collection)) return false;
      if (type !== "all" && p.type !== type) return false;
      if (size !== "all" && !p.sizes?.some((s) => s.label === size)) return false;
      if (occasion !== "all" && !p.occasionTags?.includes(occasion)) return false;
      if (inStockOnly) {
        const available = p.sizes ? p.sizes.some((s) => (s.stock ?? 1) > 0) : (p.stock ?? 1) > 0;
        if (!available) return false;
      }
      if (family !== "all") {
        const familyIds = fragrancesByFamily(family as (typeof fragranceFamilies)[number]).map((f) => f.id);
        const ids = p.fragrances?.optionIds;
        const matches = ids === "all" ? true : Array.isArray(ids) ? ids.some((id) => familyIds.includes(id)) : false;
        if (!p.fragrances?.allowed || !matches) return false;
      }
      if (price !== "all") {
        const value = startingPrice(p);
        if (price === "0-500" && value >= 500) return false;
        if (price === "500-1000" && (value < 500 || value > 1000)) return false;
        if (price === "1000-plus" && value <= 1000) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "price-asc") return startingPrice(a) - startingPrice(b);
      if (sortBy === "price-desc") return startingPrice(b) - startingPrice(a);
      if (sortBy === "newest") return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
      return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0);
    });

    return list;
  }, [products, search, collection, type, size, occasion, inStockOnly, family, price, sortBy]);

  const activeFilterCount = [collection, type, family, size, price, occasion].filter((v) => v !== "all").length + (inStockOnly ? 1 : 0);

  function resetFilters() {
    setCollection("all");
    setType("all");
    setFamily("all");
    setSize("all");
    setPrice("all");
    setOccasion("all");
    setInStockOnly(false);
  }

  return (
    <div className={lightsOn ? "lumora-night" : ""}>
      <div className={`border-b transition-colors duration-700 ${lightsOn ? "border-cream/10" : "border-line"}`}>
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-700 ${
              lightsOn ? "text-flame" : "text-brown-faint"
            }`}
          >
            Shop All
          </p>
          <h1
            className={`mt-2 font-serif-display text-3xl transition-colors duration-700 sm:text-4xl ${
              lightsOn ? "text-night-text" : "text-brown"
            }`}
          >
            Every Candle, In One Place
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search this collection…"
                aria-label="Search products"
                className={`rounded-full border px-4 py-2.5 text-sm transition-colors duration-700 focus:outline-none ${
                  lightsOn
                    ? "border-cream/25 bg-night-bg-deep text-night-text placeholder:text-night-text/40 focus:border-flame"
                    : "border-line bg-paper text-brown placeholder:text-brown-faint focus:border-brown"
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              aria-expanded={filtersOpen}
              className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors duration-700 ${
                lightsOn ? "border-cream/25 text-night-text hover:border-flame" : "border-line text-brown hover:border-brown"
              }`}
            >
              Filters
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta-deep px-1 text-[0.65rem] text-cream">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <label className="sr-only" htmlFor="sort">
              Sort by
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortValue)}
              className={`rounded-full border px-4 py-2.5 text-sm transition-colors duration-700 focus:outline-none ${
                lightsOn ? "border-cream/25 bg-night-bg-deep text-night-text" : "border-line bg-paper text-brown"
              }`}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setLightsOn((v) => !v)}
            aria-pressed={lightsOn}
            aria-label={lightsOn ? "Turn the lights back on" : "Light the collection — dim the room and glow the candles"}
            className={`group flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-700 ${
              lightsOn
                ? "border-flame bg-flame/10 text-flame"
                : "border-brown text-brown hover:bg-brown hover:text-cream"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full transition-colors duration-700 ${lightsOn ? "bg-flame animate-flicker" : "bg-brown"}`}
              aria-hidden
            />
            {lightsOn ? "Lights On" : "Light The Collection"}
          </button>
        </div>

        {filtersOpen && (
          <div
            className={`mb-8 grid grid-cols-2 gap-4 rounded-lg border p-5 transition-colors duration-700 sm:grid-cols-3 lg:grid-cols-6 ${
              lightsOn ? "border-cream/15 bg-night-bg-deep" : "border-line bg-ivory/60"
            }`}
          >
            <FilterSelect label="Collection" value={collection} onChange={setCollection} night={lightsOn}>
              <option value="all">All Collections</option>
              {productCollections.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect label="Product Type" value={type} onChange={(v) => setType(v as typeof type)} night={lightsOn}>
              <option value="all">All Types</option>
              {typeOptions.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect label="Fragrance Family" value={family} onChange={setFamily} night={lightsOn}>
              <option value="all">All Fragrances</option>
              {fragranceFamilies.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect label="Size" value={size} onChange={setSize} night={lightsOn}>
              <option value="all">All Sizes</option>
              {sizeOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect label="Price" value={price} onChange={setPrice} night={lightsOn}>
              {priceBuckets.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect label="Occasion" value={occasion} onChange={setOccasion} night={lightsOn}>
              <option value="all">All Occasions</option>
              {occasionCollections.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.name}
                </option>
              ))}
            </FilterSelect>

            <label
              className={`col-span-2 flex items-center gap-2 text-xs sm:col-span-3 lg:col-span-6 ${
                lightsOn ? "text-night-text/80" : "text-brown-soft"
              }`}
            >
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 accent-terracotta-deep"
              />
              In stock only
            </label>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className={`col-span-2 text-left text-xs underline underline-offset-4 sm:col-span-3 lg:col-span-6 ${
                  lightsOn ? "text-flame" : "text-terracotta-deep"
                }`}
              >
                Clear all filters
              </button>
            )}
          </div>
        )}

        <p className={`mb-6 text-xs transition-colors duration-700 ${lightsOn ? "text-night-text/60" : "text-brown-faint"}`}>
          {filtered.length} {filtered.length === 1 ? "candle" : "candles"}
        </p>

        {filtered.length === 0 ? (
          <p className={`py-20 text-center text-sm ${lightsOn ? "text-night-text/70" : "text-brown-soft"}`}>
            Nothing matches those filters yet — try clearing a few.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} night={lightsOn} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  night,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  night: boolean;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-xs">
      <span className={night ? "text-night-text/60" : "text-brown-faint"}>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`rounded-md border px-3 py-2 text-sm focus:outline-none ${
          night ? "border-cream/20 bg-night-bg text-night-text" : "border-line bg-paper text-brown"
        }`}
      >
        {children}
      </select>
    </label>
  );
}
