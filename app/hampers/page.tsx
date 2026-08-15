import type { Metadata } from "next";
import { SimpleProductGrid } from "@/components/shop/SimpleProductGrid";
import { hampers } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Hampers",
  description: "Ready-to-give hamper boxes from Lumora — for housewarmings, weddings, birthdays and everything in between.",
};

export default function HampersPage() {
  return (
    <div>
      <div className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Gifting</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown">Hampers</h1>
          <p className="mt-3 max-w-lg text-sm text-brown-soft">
            Ready-to-give boxes, built around our candles and accessories. No wrapping paper required — though we
            won&apos;t stop you.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <SimpleProductGrid products={hampers} />
      </div>
    </div>
  );
}
