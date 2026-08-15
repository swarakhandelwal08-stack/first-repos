import type { Metadata } from "next";
import { SimpleProductGrid } from "@/components/shop/SimpleProductGrid";
import { accessories } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Accessories",
  description: "Snuffers, trimmers, trays and more — everything to go with a Lumora candle.",
};

export default function AccessoriesPage() {
  return (
    <div>
      <div className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Accessories</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown">The Things Around The Candle</h1>
          <p className="mt-3 max-w-lg text-sm text-brown-soft">
            Snuffers, trimmers, trays and stands — small objects that make a candle habit last longer.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <SimpleProductGrid products={accessories} />
      </div>
    </div>
  );
}
