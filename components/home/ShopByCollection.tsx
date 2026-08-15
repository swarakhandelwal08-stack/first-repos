import { CollectionCard } from "@/components/collection/CollectionCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { collections } from "@/lib/data/collections";

export function ShopByCollection() {
  const featured = collections.filter((c) =>
    ["molded-candles", "sand-wax", "soy-wax", "gifting"].includes(c.slug),
  );

  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Shop by Collection</p>
            <h2 className="mt-2 font-serif-display text-3xl text-brown">Find Your Shape</h2>
          </div>
          <ButtonLink href="/collections" variant="ghost" size="sm" className="underline underline-offset-4">
            View all collections
          </ButtonLink>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c) => (
            <CollectionCard key={c.slug} collection={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
