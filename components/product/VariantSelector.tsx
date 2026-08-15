"use client";

import { useMemo, useState } from "react";
import { useCartStore } from "@/lib/store/cart";
import { colours as allColours, getColourById } from "@/lib/data/colours";
import { fragrances as allFragrances, fragranceFamilies } from "@/lib/data/fragrances";
import type { Colour, Fragrance, Product } from "@/lib/types";

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function VariantSelector({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.open);

  const sizes = product.sizes ?? [];
  const [sizeId, setSizeId] = useState<string | undefined>(sizes[0]?.id);

  const colourEnabled = !!product.colours?.allowed;
  const availableColours: Colour[] = useMemo(
    () => (colourEnabled ? allColours.filter((c) => product.colours!.optionIds.includes(c.id)) : []),
    [colourEnabled, product.colours],
  );
  const [colourId, setColourId] = useState<string | undefined>(undefined);
  const [customColourText, setCustomColourText] = useState("");
  const [colourIsCustom, setColourIsCustom] = useState(false);

  const fragranceEnabled = !!product.fragrances?.allowed;
  const availableFragrances: Fragrance[] = useMemo(() => {
    if (!fragranceEnabled) return [];
    const ids = product.fragrances!.optionIds;
    return ids === "all" ? allFragrances : allFragrances.filter((f) => ids.includes(f.id));
  }, [fragranceEnabled, product.fragrances]);
  const [fragranceId, setFragranceId] = useState<string | undefined>(undefined);
  const [customFragranceText, setCustomFragranceText] = useState("");
  const [fragranceIsCustom, setFragranceIsCustom] = useState(false);
  const [fragranceSearch, setFragranceSearch] = useState("");
  const [familyFilter, setFamilyFilter] = useState<string>("All");

  const [quantity, setQuantity] = useState(1);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const filteredFragrances = useMemo(() => {
    return availableFragrances.filter((f) => {
      const matchesFamily = familyFilter === "All" || f.family === familyFilter;
      const matchesSearch = f.name.toLowerCase().includes(fragranceSearch.trim().toLowerCase());
      return matchesFamily && matchesSearch;
    });
  }, [availableFragrances, familyFilter, fragranceSearch]);

  const selectedSize = sizes.find((s) => s.id === sizeId);
  const selectedColour = colourId ? getColourById(colourId) : undefined;
  const selectedFragrance = fragranceId ? allFragrances.find((f) => f.id === fragranceId) : undefined;

  const unitPrice = selectedSize?.price ?? product.price;

  const colourComplete = !colourEnabled || (colourIsCustom ? customColourText.trim().length > 0 : !!colourId);
  const fragranceComplete =
    !fragranceEnabled || (fragranceIsCustom ? customFragranceText.trim().length > 0 : !!fragranceId);
  const sizeComplete = sizes.length === 0 || !!sizeId;
  const canAddToCart = sizeComplete && colourComplete && fragranceComplete;

  function handleAddToCart() {
    if (!canAddToCart) {
      setAttemptedSubmit(true);
      return;
    }
    addItem({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      image: product.images[0] ?? { src: "", alt: product.name },
      quantity,
      unitPrice,
      choice: {
        size: selectedSize,
        colour: colourEnabled
          ? colourIsCustom
            ? { custom: true, description: customColourText.trim() }
            : selectedColour
          : undefined,
        fragrance: fragranceEnabled
          ? fragranceIsCustom
            ? { custom: true, description: customFragranceText.trim() }
            : selectedFragrance
          : undefined,
      },
    });
    setJustAdded(true);
    openCart();
  }

  return (
    <div className="space-y-8">
      {sizes.length > 0 && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">
            Size {sizes.length > 1 && <span className="text-brown-soft">— choose one</span>}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {sizes.map((size) => (
              <button
                key={size.id}
                type="button"
                onClick={() => setSizeId(size.id)}
                aria-pressed={sizeId === size.id}
                className={`rounded-full border px-4 py-2.5 text-sm transition-colors ${
                  sizeId === size.id
                    ? "border-brown bg-brown text-cream"
                    : "border-line text-brown hover:border-brown"
                }`}
              >
                {size.label}
                <span className="ml-1.5 opacity-70">{formatINR(size.price)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {colourEnabled && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">Colour</p>
          <div className="flex flex-wrap items-center gap-3">
            {availableColours.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setColourId(c.id);
                  setColourIsCustom(false);
                }}
                aria-pressed={colourId === c.id && !colourIsCustom}
                aria-label={c.name}
                title={c.name}
                className={`h-9 w-9 rounded-full border-2 transition-all ${
                  colourId === c.id && !colourIsCustom
                    ? "border-brown scale-110"
                    : "border-transparent hover:scale-105"
                }`}
                style={{ backgroundColor: c.hex, boxShadow: "inset 0 0 0 1px rgba(58,42,28,0.18)" }}
              />
            ))}
            {product.colours?.customAllowed && (
              <button
                type="button"
                onClick={() => setColourIsCustom(true)}
                aria-pressed={colourIsCustom}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  colourIsCustom ? "border-brown bg-brown text-cream" : "border-line text-brown hover:border-brown"
                }`}
              >
                Custom Colour
              </button>
            )}
          </div>
          {!colourIsCustom && selectedColour && (
            <p className="mt-2 text-xs text-brown-soft">Selected: {selectedColour.name}</p>
          )}
          {colourIsCustom && (
            <div className="mt-3">
              <label htmlFor="custom-colour" className="mb-1.5 block text-xs text-brown-soft">
                Tell us the colour you&apos;d like.
              </label>
              <input
                id="custom-colour"
                type="text"
                value={customColourText}
                onChange={(e) => setCustomColourText(e.target.value)}
                placeholder="e.g. Dusty lavender, deep forest green…"
                className="w-full rounded-md border border-line bg-paper px-4 py-2.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none"
              />
            </div>
          )}
          {attemptedSubmit && !colourComplete && (
            <p className="mt-2 text-xs text-terracotta-deep">Please choose a colour to continue.</p>
          )}
        </div>
      )}

      {fragranceEnabled && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">Choose Your Fragrance</p>

          <input
            type="search"
            value={fragranceSearch}
            onChange={(e) => setFragranceSearch(e.target.value)}
            placeholder="Search fragrances…"
            aria-label="Search fragrances"
            className="mb-3 w-full rounded-md border border-line bg-paper px-4 py-2.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none"
          />

          <div className="thin-scroll mb-3 flex gap-2 overflow-x-auto pb-1">
            {["All", ...fragranceFamilies].map((family) => (
              <button
                key={family}
                type="button"
                onClick={() => setFamilyFilter(family)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                  familyFilter === family
                    ? "border-brown bg-brown text-cream"
                    : "border-line text-brown-soft hover:border-brown"
                }`}
              >
                {family}
              </button>
            ))}
          </div>

          <div className="thin-scroll grid max-h-56 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
            {filteredFragrances.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFragranceId(f.id);
                  setFragranceIsCustom(false);
                }}
                aria-pressed={fragranceId === f.id && !fragranceIsCustom}
                className={`rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  fragranceId === f.id && !fragranceIsCustom
                    ? "border-brown bg-ivory"
                    : "border-line hover:border-brown"
                }`}
              >
                <span className="block text-brown">{f.name}</span>
                <span className="block text-xs text-brown-faint">{f.family}</span>
              </button>
            ))}
            {filteredFragrances.length === 0 && (
              <p className="col-span-full py-3 text-sm text-brown-soft">No fragrances match that search.</p>
            )}
          </div>

          {product.fragrances?.customAllowed && (
            <button
              type="button"
              onClick={() => setFragranceIsCustom(true)}
              aria-pressed={fragranceIsCustom}
              className={`mt-3 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                fragranceIsCustom ? "border-brown bg-brown text-cream" : "border-line text-brown hover:border-brown"
              }`}
            >
              Custom Fragrance
            </button>
          )}

          {!fragranceIsCustom && selectedFragrance && (
            <p className="mt-2 text-xs text-brown-soft">
              Selected: {selectedFragrance.name} — {selectedFragrance.description}
            </p>
          )}
          {fragranceIsCustom && (
            <div className="mt-3">
              <label htmlFor="custom-fragrance" className="mb-1.5 block text-xs text-brown-soft">
                Describe the fragrance you have in mind.
              </label>
              <input
                id="custom-fragrance"
                type="text"
                value={customFragranceText}
                onChange={(e) => setCustomFragranceText(e.target.value)}
                placeholder="e.g. Something between sandalwood and fresh linen…"
                className="w-full rounded-md border border-line bg-paper px-4 py-2.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none"
              />
            </div>
          )}
          {attemptedSubmit && !fragranceComplete && (
            <p className="mt-2 text-xs text-terracotta-deep">Please choose a fragrance to continue.</p>
          )}
        </div>
      )}

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">Quantity</p>
        <div className="flex w-fit items-center rounded-full border border-line">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="flex h-10 w-10 items-center justify-center text-brown hover:text-terracotta-deep"
          >
            –
          </button>
          <span className="w-8 text-center text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="flex h-10 w-10 items-center justify-center text-brown hover:text-terracotta-deep"
          >
            +
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-ivory/60 p-5">
        <p className="mb-2 font-serif-display text-base text-brown">Your Candle</p>
        <dl className="space-y-1 text-sm text-brown-soft">
          {selectedSize && (
            <div className="flex justify-between">
              <dt>Size</dt>
              <dd className="text-brown">{selectedSize.label}</dd>
            </div>
          )}
          {colourEnabled && (
            <div className="flex justify-between">
              <dt>Colour</dt>
              <dd className="text-brown">
                {colourIsCustom
                  ? customColourText || "Not selected"
                  : selectedColour?.name ?? "Not selected"}
              </dd>
            </div>
          )}
          {fragranceEnabled && (
            <div className="flex justify-between">
              <dt>Fragrance</dt>
              <dd className="text-brown">
                {fragranceIsCustom
                  ? customFragranceText || "Not selected"
                  : selectedFragrance?.name ?? "Not selected"}
              </dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt>Quantity</dt>
            <dd className="text-brown">{quantity}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-line pt-2 font-medium">
            <dt className="text-brown">Total</dt>
            <dd className="text-brown">{formatINR(unitPrice * quantity)}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full rounded-full bg-brown px-8 py-4 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
      >
        {justAdded ? "Added — Add Another" : "Add to Cart"}
      </button>
    </div>
  );
}
