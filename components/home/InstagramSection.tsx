import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";

const handle = "@lumorabyswara"; // editable — swap for the real handle

const tiles = Array.from({ length: 6 }).map((_, i) => ({
  src: `/images/instagram/tile-${i + 1}.jpg`,
  alt: `Lumora by Swara on Instagram, post ${i + 1}`,
}));

export function InstagramSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">A Little More Lumora</p>
        <a
          href={`https://instagram.com/${handle.replace("@", "")}`}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-2 inline-block font-serif-display text-2xl text-brown hover:text-terracotta-deep"
        >
          {handle}
        </a>
      </Reveal>

      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {tiles.map((tile) => (
          <div key={tile.src} className="relative aspect-square overflow-hidden rounded-md bg-beige">
            <EditorialImage src={tile.src} alt={tile.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}
