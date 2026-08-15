import { ButtonLink } from "@/components/ui/Button";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";

export function SandWaxFeature() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      <Reveal className="flex flex-col justify-center px-6 py-16 sm:px-12 sm:py-24 lg:py-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-deep">Our Bestseller</p>
        <h2 className="mt-3 max-w-md font-serif-display text-3xl text-brown sm:text-4xl">
          The Lumora Sand Wax Candle
        </h2>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-brown-soft">
          Wax that pours like sand and holds whatever shape you give it. Reheat it, reshape it, light it again —
          our most-loved format, and the one that started it all.
        </p>
        <div className="mt-8">
          <ButtonLink href="/sand-wax" variant="primary">
            Shop Sand Wax
          </ButtonLink>
        </div>
      </Reveal>

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige lg:aspect-auto">
        <EditorialImage src="/images/home/sand-wax-feature.jpg" alt="The Lumora Sand Wax Candle, hand-shaped in a glass vessel" />
      </div>
    </section>
  );
}
