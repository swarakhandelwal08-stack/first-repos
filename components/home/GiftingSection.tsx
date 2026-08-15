import { CollectionCard } from "@/components/collection/CollectionCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { hampers } from "@/lib/data/products";

export function GiftingSection() {
  const featuredHampers = hampers.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Gifting</p>
          <h2 className="mt-2 font-serif-display text-3xl text-brown">For Them. For You. For The Moment.</h2>
        </div>
        <ButtonLink href="/hampers" variant="ghost" size="sm" className="underline underline-offset-4">
          Shop hampers
        </ButtonLink>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {featuredHampers.map((h) => (
          <CollectionCard
            key={h.id}
            href={`/products/${h.slug}`}
            collection={{
              slug: h.slug,
              name: h.name,
              description: h.tagline ?? "",
              image: h.images[0] ?? { src: "", alt: h.name },
              kind: "product",
            }}
            cta="Shop this hamper"
          />
        ))}
      </div>
    </section>
  );
}
