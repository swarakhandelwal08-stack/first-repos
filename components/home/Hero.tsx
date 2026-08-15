import { ButtonLink } from "@/components/ui/Button";
import { EditorialImage } from "@/components/ui/EditorialImage";

export function Hero() {
  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-beige">
      <EditorialImage src="/images/home/hero.jpg" alt="A Lumora candle burning on a low table at dusk" priority />
      <div className="absolute inset-0 bg-gradient-to-t from-brown/70 via-brown/15 to-transparent" />

      <div className="relative flex h-full flex-col items-start justify-end px-6 pb-16 sm:px-12 sm:pb-20">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-cream/85">Handcrafted in Jaipur</p>
        <h1 className="max-w-2xl font-serif-display text-4xl leading-[1.08] text-cream sm:text-6xl">
          Lumora isn&apos;t just a candle. It&apos;s a moment of pause.
        </h1>
        <p className="mt-5 max-w-md text-sm text-cream/85 sm:text-base">
          Hand-poured, hand-finished, made in small batches for the evenings that need a little more warmth.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/shop" variant="primary">
            Shop Candles
          </ButtonLink>
          <ButtonLink href="/our-story" variant="outline-light">
            Explore Lumora
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
