import type { Metadata } from "next";
import { CollectionCard } from "@/components/collection/CollectionCard";
import { Reveal } from "@/components/ui/Reveal";
import { collections, moodCollections, occasionCollections, styleCollections } from "@/lib/data/collections";

export const metadata: Metadata = {
  title: "Collections",
  description: "Shop Lumora by collection, mood, occasion or style — molded, jar, sand wax, soy wax, gifting and more.",
};

function CollectionRow({ title, subtitle, items }: { title: string; subtitle: string; items: typeof collections }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <Reveal className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">{subtitle}</p>
        <h2 className="mt-2 font-serif-display text-3xl text-brown">{title}</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((c) => (
          <CollectionCard key={c.slug} collection={c} />
        ))}
      </div>
    </section>
  );
}

export default function CollectionsPage() {
  return (
    <div>
      <div className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Shop by</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown">Collections</h1>
          <p className="mt-3 max-w-lg text-sm text-brown-soft">
            Browse by what a candle is, or by what it&apos;s for — mood, occasion or style. Everything here changes
            as the studio grows.
          </p>
        </div>
      </div>

      <CollectionRow title="Shop by Collection" subtitle="What it is" items={collections} />
      <CollectionRow title="Shop by Mood" subtitle="What you need right now" items={moodCollections} />
      <CollectionRow title="Shop by Occasion" subtitle="What it's for" items={occasionCollections} />
      <CollectionRow title="Shop by Style" subtitle="How it looks" items={styleCollections} />
    </div>
  );
}
