import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { VariantSelector } from "@/components/product/VariantSelector";
import { getProductBySlug } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "The Lumora Sand Wax Candle",
  description:
    "Wax that pours, moulds and reuses like sand. Discover the story behind Lumora's signature sand wax candle, how to use it, and how to care for it.",
};

const useSteps = [
  { n: "01", title: "Pour", body: "Pour the sand wax into any heat-safe glass or ceramic vessel you like." },
  { n: "02", title: "Shape", body: "Press and mould it — flatten it, mound it, layer two colours together." },
  { n: "03", title: "Place The Wick", body: "Set the included wick upright at the centre and pack the wax around its base." },
  { n: "04", title: "Light It", body: "Trim the wick to 5mm and light as you would any candle." },
  { n: "05", title: "Reuse", body: "Once cooled, reheat gently and reshape it — the same wax, a new form." },
];

export default function SandWaxPage() {
  const product = getProductBySlug("sand-wax-candle");
  if (!product) notFound();

  return (
    <div>
      <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden bg-beige">
        <EditorialImage src="/images/sand-wax/hero.jpg" alt="The Lumora Sand Wax Candle poured into a glass vessel" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-brown/70 via-brown/10 to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-16 text-center sm:pb-20">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-cream/85">Our Signature Format</p>
          <h1 className="max-w-2xl font-serif-display text-4xl leading-[1.1] text-cream sm:text-6xl">
            The Lumora Sand Wax Candle
          </h1>
          <p className="mx-auto mt-5 max-w-md text-sm text-cream/85 sm:text-base">
            Wax that behaves like sand — pour it, press it, shape it, and when it&apos;s spent, reheat it and start again.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:px-8">
        <Reveal>
          <p className="font-serif-display text-2xl leading-relaxed text-brown sm:text-3xl">
            Most candles ask you to choose a shape before you&apos;ve lit a single flame.
          </p>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-brown-soft">
            Sand wax asks the opposite. It arrives loose, fine-grained, almost like sand from a very warm beach —
            and it stays that way until you decide what it should become. Mound it in a bowl, press it into a jar,
            split it into two colours in the same vessel. It&apos;s less a candle format and more a way of making
            one, over and over.
          </p>
        </Reveal>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-beige">
            <EditorialImage src="/images/sand-wax/texture.jpg" alt="Close-up of Lumora sand wax texture, being shaped by hand" />
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">What Sand Wax Is</p>
            <h2 className="mt-2 font-serif-display text-3xl text-brown">Not Sand. Not Quite Wax Either.</h2>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              Sand wax is a fine, granular wax blend developed to hold its shape without a mould. It pours like
              sand, packs like wet clay, and burns like any other hand-poured candle once a wick is set into it.
              Every batch is finished by hand in our Jaipur studio — the texture is the whole point.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              It&apos;s different because it isn&apos;t locked into a single form the moment you buy it. The same
              250g pouch can become a low, wide dish candle one week and a tall narrow jar the next.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">How To Use It</p>
          <h2 className="mt-2 font-serif-display text-3xl text-brown">Five Steps, No Mould Required</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {useSteps.map((step, i) => (
            <Reveal key={step.n} delay={i * 80}>
              <p className="font-serif-display text-3xl text-terracotta-deep/70">{step.n}</p>
              <h3 className="mt-2 font-serif-display text-lg text-brown">{step.title}</h3>
              <p className="mt-1.5 text-sm text-brown-soft">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brown text-cream">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/70">Care</p>
            <h2 className="mt-2 font-serif-display text-3xl">How To Care For Your Sand Wax Candle</h2>
            <ul className="mx-auto mt-6 max-w-lg space-y-3 text-left text-sm text-cream/85">
              <li>— Store any unused wax in a cool, dry place, away from direct sunlight.</li>
              <li>— Always burn on a heat-safe, flat surface, and never leave a lit candle unattended.</li>
              <li>— Keep the wick trimmed to 5mm before every burn for a clean, even flame.</li>
              <li>— To reshape, gently warm the wax until pliable, then re-mould and reinsert a fresh wick.</li>
              <li>— Let the wax cool completely before touching or moving it into a new shape.</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-square w-full overflow-hidden rounded-lg bg-beige">
            <EditorialImage src={product.images[0]?.src ?? ""} alt={product.images[0]?.alt ?? product.name} />
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Shop This Piece</p>
            <h2 className="mt-2 font-serif-display text-3xl text-brown">{product.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-brown-soft">{product.description}</p>
            <div className="mt-8">
              <VariantSelector product={product} />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
