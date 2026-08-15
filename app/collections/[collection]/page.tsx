import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ProductCard } from "@/components/product/ProductCard";
import {
  collections,
  moodCollections,
  occasionCollections,
  styleCollections,
  getCollectionBySlug,
} from "@/lib/data/collections";
import { getProductsForAnyCollection } from "@/lib/data/products";

interface PageProps {
  params: Promise<{ collection: string }>;
}

export async function generateStaticParams() {
  const all = [...collections, ...moodCollections, ...occasionCollections, ...styleCollections];
  const uniqueSlugs = Array.from(new Set(all.map((c) => c.slug)));
  return uniqueSlugs.map((collection) => ({ collection }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { collection: slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};
  return { title: collection.name, description: collection.description };
}

export default async function CollectionPage({ params }: PageProps) {
  const { collection: slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const productList = getProductsForAnyCollection(slug);

  return (
    <div>
      <div className="relative h-72 w-full overflow-hidden bg-beige sm:h-80">
        <EditorialImage src={collection.image.src} alt={collection.image.alt} priority />
        <div className="absolute inset-0 bg-gradient-to-t from-brown/60 via-brown/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-8 sm:px-8">
          <h1 className="font-serif-display text-3xl text-cream sm:text-4xl">{collection.name}</h1>
          <p className="mt-2 max-w-md text-sm text-cream/85">{collection.description}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <p className="mb-6 text-xs text-brown-faint">
          {productList.length} {productList.length === 1 ? "product" : "products"}
        </p>
        {productList.length === 0 ? (
          <p className="py-16 text-center text-sm text-brown-soft">
            Nothing in this collection yet — new pieces are on the way.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {productList.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
