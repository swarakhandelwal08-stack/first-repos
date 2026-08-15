import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { VariantSelector } from "@/components/product/VariantSelector";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { allProducts, getProductBySlug, getProductsByCollection, hasMultipleSizes, startingPrice } from "@/lib/data/products";

interface PageProps {
  params: Promise<{ product: string }>;
}

export async function generateStaticParams() {
  return allProducts.map((p) => ({ product: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { product: slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.tagline ?? product.description,
    openGraph: {
      title: product.name,
      description: product.tagline ?? product.description,
      images: product.images[0] ? [{ url: product.images[0].src }] : undefined,
    },
  };
}

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default async function ProductPage({ params }: PageProps) {
  const { product: slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getProductsByCollection(product.collections[0] ?? "")
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const price = startingPrice(product);
  const showFrom = hasMultipleSizes(product);

  const details: { label: string; value: string }[] = [];
  if (product.waxType) details.push({ label: "Wax Type", value: product.waxType.replace(/^\w/, (c) => c.toUpperCase()) });
  if (product.burnTimeHours) details.push({ label: "Burn Time", value: product.burnTimeHours });
  if (product.dimensions) details.push({ label: "Dimensions", value: product.dimensions });
  if (product.materials?.length) details.push({ label: "Materials", value: product.materials.join(", ") });
  if (product.contents?.length) details.push({ label: "Contents", value: product.contents.join(", ") });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((i) => i.src),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-brown-faint">
        <Link href="/shop" className="hover:text-terracotta-deep">
          Shop
        </Link>
        <span>/</span>
        <span className="text-brown-soft">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-3">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-beige">
            <EditorialImage src={product.images[0]?.src ?? ""} alt={product.images[0]?.alt ?? product.name} priority />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {product.images.slice(1).map((img) => (
                <div key={img.src} className="relative aspect-square overflow-hidden rounded-md bg-beige">
                  <EditorialImage src={img.src} alt={img.alt} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-brown-faint">
            {product.collections[0]?.replace(/-/g, " ")}
          </p>
          <h1 className="mt-2 font-serif-display text-3xl leading-tight text-brown sm:text-4xl">{product.name}</h1>
          {product.tagline && <p className="mt-2 text-base text-brown-soft italic">{product.tagline}</p>}
          <p className="mt-4 text-lg text-brown">
            {showFrom ? "From " : ""}
            {formatINR(price)}
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-brown-soft">{product.description}</p>

          <div className="mt-8 border-t border-line pt-8">
            <VariantSelector product={product} />
          </div>

          {details.length > 0 && (
            <div className="mt-10 space-y-3 border-t border-line pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">Details</p>
              <dl className="space-y-2 text-sm">
                {details.map((d) => (
                  <div key={d.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                    <dt className="w-32 shrink-0 text-brown-faint">{d.label}</dt>
                    <dd className="text-brown-soft">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {product.careInstructions && (
            <div className="mt-6 space-y-2 border-t border-line pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brown-faint">Care Instructions</p>
              <p className="text-sm leading-relaxed text-brown-soft">{product.careInstructions}</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <Reveal className="mt-24">
          <h2 className="mb-8 font-serif-display text-2xl text-brown">You Might Also Like</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
