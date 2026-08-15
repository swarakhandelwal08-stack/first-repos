"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { fragranceFamilies, fragrancesByFamily } from "@/lib/data/fragrances";
import { getProductsForFragrance } from "@/lib/data/products";
import type { Fragrance } from "@/lib/types";

const familyBlurb: Record<(typeof fragranceFamilies)[number], string> = {
  Fruity: "Bright, juicy, orchard-and-berry notes.",
  Floral: "Petals, both true-to-bloom and abstract.",
  Musky: "Skin-close, soft, and quietly warm.",
  Aquatic: "Water, rain and mineral-fresh air.",
  Woody: "Sandalwood, cedar, oud — grounded and warm.",
  Fresh: "Herbal, citrus, wide-awake notes.",
  Sweet: "Vanilla, caramel, spice-kissed desserts.",
  Spiced: "Clove, cardamom, pepper — festive warmth.",
};

function IntensityDots({ intensity }: { intensity: Fragrance["intensity"] }) {
  const level = intensity === "light" ? 1 : intensity === "medium" ? 2 : 3;
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Intensity: ${intensity}`}>
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${i <= level ? "bg-terracotta-deep" : "bg-line"}`}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function FragranceBarClient() {
  const searchParams = useSearchParams();
  const scentParam = searchParams.get("scent");
  const [activeId, setActiveId] = useState<string | null>(scentParam);
  const [search, setSearch] = useState("");

  // Keep the open fragrance in sync with the ?scent= query param (e.g. from
  // global search) via a synchronous render-time reset rather than an
  // effect — see https://react.dev/learn/you-might-not-need-an-effect.
  const [prevScentParam, setPrevScentParam] = useState(scentParam);
  if (scentParam !== prevScentParam) {
    setPrevScentParam(scentParam);
    if (scentParam) setActiveId(scentParam);
  }

  const active = useMemo(() => {
    if (!activeId) return null;
    for (const family of fragranceFamilies) {
      const found = fragrancesByFamily(family).find((f) => f.id === activeId);
      if (found) return found;
    }
    return null;
  }, [activeId]);

  const activeProducts = active ? getProductsForFragrance(active.id) : [];

  return (
    <div>
      <div className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Enter</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown">The Fragrance Bar</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-brown-soft">
            Almost fifty scents, grouped the way a perfumer would think about them — not a catalogue, a library.
            Browse by family, or search for something specific.
          </p>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search fragrances…"
            aria-label="Search fragrances"
            className="mx-auto mt-6 block w-full max-w-sm rounded-full border border-line bg-paper px-5 py-3 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none"
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        {fragranceFamilies.map((family) => {
          const items = fragrancesByFamily(family).filter((f) =>
            f.name.toLowerCase().includes(search.trim().toLowerCase()),
          );
          if (items.length === 0) return null;
          return (
            <section key={family} className="mb-16">
              <div className="mb-6">
                <h2 className="font-serif-display text-2xl text-brown">{family}</h2>
                <p className="mt-1 text-sm text-brown-soft">{familyBlurb[family]}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {items.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveId(f.id)}
                    className="rounded-lg border border-line bg-paper p-4 text-left transition-colors hover:border-brown"
                  >
                    <p className="font-serif-display text-base text-brown">{f.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-brown-soft">{f.description}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <IntensityDots intensity={f.intensity} />
                      <span className="text-[0.65rem] uppercase tracking-wide text-brown-faint">{f.intensity}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Close fragrance details"
            onClick={() => setActiveId(null)}
            className="absolute inset-0 bg-brown/40 backdrop-blur-sm"
          />
          <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-paper p-7 shadow-2xl sm:rounded-2xl">
            <button
              type="button"
              onClick={() => setActiveId(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center text-brown hover:text-terracotta-deep"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta-deep">{active.family}</p>
            <h3 className="mt-1 font-serif-display text-2xl text-brown">{active.name}</h3>
            <div className="mt-2">
              <IntensityDots intensity={active.intensity} />
              <span className="ml-2 text-xs uppercase tracking-wide text-brown-faint">{active.intensity} intensity</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">{active.description}</p>

            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">Notes</p>
              <div className="flex flex-wrap gap-2">
                {active.notes.map((note) => (
                  <span key={note} className="rounded-full border border-line px-3 py-1 text-xs text-brown-soft">
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {activeProducts.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">
                  Available In
                </p>
                <ul className="space-y-2">
                  {activeProducts.slice(0, 6).map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.slug}`}
                        onClick={() => setActiveId(null)}
                        className="text-sm text-brown hover:text-terracotta-deep"
                      >
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
