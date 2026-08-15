import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getBestsellers } from "@/lib/data/products";

export function Bestsellers() {
  const items = getBestsellers().slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Bestsellers</p>
          <h2 className="mt-2 font-serif-display text-3xl text-brown">The Ones You Keep Coming Back To</h2>
        </div>
        <ButtonLink href="/collections/bestsellers" variant="ghost" size="sm" className="underline underline-offset-4">
          View all bestsellers
        </ButtonLink>
      </Reveal>

      <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
