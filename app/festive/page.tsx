import type { Metadata } from "next";
import { SimpleProductGrid } from "@/components/shop/SimpleProductGrid";
import { getProductsByCollection } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Festive",
  description: "Tea lights, diyas and oil candles from Lumora — for Diwali, festivals and the season of light.",
};

export default function FestivePage() {
  const items = getProductsByCollection("festive");

  return (
    <div>
      <div className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">The Season Of Light</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown">Festive</h1>
          <p className="mt-3 max-w-lg text-sm text-brown-soft">
            Tea lights, diyas and oil candles, made for the evenings the whole house lights up together.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <SimpleProductGrid products={items} />
      </div>
    </div>
  );
}
