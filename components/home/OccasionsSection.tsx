import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { occasionCollections } from "@/lib/data/collections";

const featuredSlugs = ["wedding", "return-gifts", "birthday", "housewarming", "festive"];

export function OccasionsSection() {
  const featured = occasionCollections.filter((o) => featuredSlugs.includes(o.slug));

  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Occasions</p>
          <h2 className="mt-2 font-serif-display text-3xl text-brown">A Candle For Every Reason</h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {featured.map((o) => (
            <Link key={o.slug} href={`/collections/${o.slug}`} className="group block">
              <div className="relative aspect-square w-full overflow-hidden rounded-full bg-beige">
                <EditorialImage src={o.image.src} alt={o.image.alt} />
                <div className="absolute inset-0 flex items-center justify-center bg-brown/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-xs font-semibold uppercase tracking-wide text-cream">Shop</span>
                </div>
              </div>
              <p className="mt-3 text-center font-serif-display text-base text-brown">{o.name}</p>
            </Link>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <ButtonLink href="/make-it-yours" variant="outline">
            Make It Personal
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
