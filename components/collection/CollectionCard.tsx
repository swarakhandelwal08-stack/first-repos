import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import type { Collection } from "@/lib/types";

export function CollectionCard({
  collection,
  cta = "Shop the edit",
  href,
}: {
  collection: Collection;
  cta?: string;
  href?: string;
}) {
  return (
    <Link href={href ?? `/collections/${collection.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-beige">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
          <EditorialImage src={collection.image.src} alt={collection.image.alt} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brown/55 via-brown/0 to-brown/0" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-serif-display text-xl text-cream">{collection.name}</h3>
          <p className="mt-1 text-xs text-cream/85">{collection.description}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-cream underline-offset-4 group-hover:underline">
            {cta}
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
