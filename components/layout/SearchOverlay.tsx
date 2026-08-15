"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useUIStore } from "@/lib/store/ui";
import { allProducts, startingPrice } from "@/lib/data/products";
import { collections } from "@/lib/data/collections";
import { fragrances } from "@/lib/data/fragrances";

export function SearchOverlay() {
  const isOpen = useUIStore((s) => s.isSearchOpen);
  const close = useUIStore((s) => s.closeSearch);
  const [query, setQuery] = useState("");

  // Reset the search text once the overlay finishes closing (synchronous
  // render-time reset, per https://react.dev/learn/you-might-not-need-an-effect).
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (!isOpen) setQuery("");
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  const q = query.trim().toLowerCase();

  const productResults = useMemo(
    () => (q ? allProducts.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6) : []),
    [q],
  );
  const collectionResults = useMemo(
    () => (q ? collections.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 4) : []),
    [q],
  );
  const fragranceResults = useMemo(
    () => (q ? fragrances.filter((f) => f.name.toLowerCase().includes(q) || f.family.toLowerCase().includes(q)).slice(0, 6) : []),
    [q],
  );

  const hasResults = productResults.length + collectionResults.length + fragranceResults.length > 0;

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-400 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close search"
        onClick={close}
        className="absolute inset-0 bg-brown/40 backdrop-blur-sm"
      />
      <div
        className={`absolute left-1/2 top-0 w-full max-w-2xl -translate-x-1/2 bg-paper shadow-2xl transition-transform duration-400 ${
          isOpen ? "translate-y-0" : "-translate-y-6"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-line px-6 py-5">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-brown-faint" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            autoFocus={isOpen}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search candles, collections, fragrances…"
            aria-label="Search Lumora"
            className="w-full bg-transparent font-serif-display text-lg text-brown placeholder:text-brown-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 items-center justify-center text-brown hover:text-terracotta-deep"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {q && (
          <div className="max-h-[70vh] overflow-y-auto px-6 py-6">
            {!hasResults && (
              <p className="py-8 text-center text-sm text-brown-soft">
                Nothing found for &ldquo;{query}&rdquo; — try a collection, a scent family or a product name.
              </p>
            )}

            {productResults.length > 0 && (
              <div className="mb-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Products</p>
                <ul className="space-y-3">
                  {productResults.map((p) => (
                    <li key={p.id}>
                      <Link href={`/products/${p.slug}`} onClick={close} className="flex items-center justify-between group">
                        <span className="text-brown group-hover:text-terracotta-deep">{p.name}</span>
                        <span className="text-sm text-brown-faint">From ₹{startingPrice(p).toLocaleString("en-IN")}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {collectionResults.length > 0 && (
              <div className="mb-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Collections</p>
                <ul className="space-y-3">
                  {collectionResults.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/collections/${c.slug}`} onClick={close} className="text-brown hover:text-terracotta-deep">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {fragranceResults.length > 0 && (
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Fragrances</p>
                <ul className="space-y-3">
                  {fragranceResults.map((f) => (
                    <li key={f.id}>
                      <Link href={`/fragrance-bar?scent=${f.id}`} onClick={close} className="flex items-center justify-between group">
                        <span className="text-brown group-hover:text-terracotta-deep">{f.name}</span>
                        <span className="text-sm text-brown-faint">{f.family}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
