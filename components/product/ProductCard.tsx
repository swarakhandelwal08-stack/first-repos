"use client";

import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { useWishlistStore } from "@/lib/store/wishlist";
import { useCartStore } from "@/lib/store/cart";
import { hasMultipleSizes, startingPrice } from "@/lib/data/products";
import type { Product } from "@/lib/types";

const typeLabels: Record<Product["type"], string> = {
  molded: "Molded Candle",
  jar: "Jar Candle",
  "sand-wax": "Sand Wax Candle",
  "soy-wax": "Soy Wax Candle",
  "tea-light": "Tea Light",
  diya: "Diya Candle",
  oil: "Oil Candle",
  accessory: "Accessory",
  hamper: "Hamper",
};

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function needsSelection(product: Product) {
  return product.fragrances?.allowed || product.colours?.allowed || hasMultipleSizes(product);
}

export function ProductCard({
  product,
  priority = false,
  night = false,
}: {
  product: Product;
  priority?: boolean;
  /** Renders the Lights On evening treatment (flame + glow) — used on the Shop All page. */
  night?: boolean;
}) {
  const isWishlisted = useWishlistStore((s) => s.has(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addItem = useCartStore((s) => s.addItem);

  const price = startingPrice(product);
  const showFrom = hasMultipleSizes(product);
  const quickAddable = !needsSelection(product);

  return (
    <div className={`group relative flex flex-col ${night ? "lumora-night" : ""}`}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-beige">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <EditorialImage src={product.images[0]?.src ?? ""} alt={product.images[0]?.alt ?? product.name} priority={priority} />
          </div>
          {night && (
            <>
              <span className="glow-ring" aria-hidden />
              <span className="flame" aria-hidden />
            </>
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.bestseller && (
            <span className="pointer-events-auto rounded-full bg-brown px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-wide text-cream">
              Bestseller
            </span>
          )}
          {product.newArrival && (
            <span className="pointer-events-auto rounded-full bg-terracotta-deep px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-wide text-cream">
              New
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={isWishlisted}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-paper/90 text-brown shadow-sm transition-colors hover:text-terracotta-deep"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill={isWishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.6}
          >
            <path
              d="M12 20.5s-7.5-4.6-9.8-9.2C.6 7.7 2.4 4.5 5.6 4c2-.3 3.7.6 4.9 2.2C11.7 4.6 13.4 3.7 15.4 4c3.2.5 5 3.7 3.4 7.3-2.3 4.6-9.8 9.2-9.8 9.2Z"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {quickAddable ? (
            <button
              type="button"
              onClick={() =>
                addItem({
                  productId: product.id,
                  productSlug: product.slug,
                  productName: product.name,
                  image: product.images[0] ?? { src: "", alt: product.name },
                  quantity: 1,
                  unitPrice: price,
                  choice: { size: product.sizes?.[0] },
                })
              }
              className="w-full rounded-full bg-paper/95 py-2.5 text-xs font-semibold tracking-wide text-brown backdrop-blur transition-colors hover:bg-brown hover:text-cream"
            >
              Quick Add
            </button>
          ) : (
            <Link
              href={`/products/${product.slug}`}
              className="block w-full rounded-full bg-paper/95 py-2.5 text-center text-xs font-semibold tracking-wide text-brown backdrop-blur transition-colors hover:bg-brown hover:text-cream"
            >
              Select Options
            </Link>
          )}
        </div>
      </div>

      <div className="mt-3.5">
        <p className={`text-[0.68rem] uppercase tracking-[0.1em] ${night ? "text-night-text/60" : "text-brown-faint"}`}>
          {typeLabels[product.type]}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3
            className={`mt-1 font-serif-display text-base leading-snug transition-colors group-hover:text-flame ${
              night ? "text-night-text" : "text-brown"
            }`}
          >
            {product.name}
          </h3>
        </Link>
        <p className={`mt-1 text-sm ${night ? "text-night-text/75" : "text-brown-soft"}`}>
          {showFrom ? "From " : ""}
          {formatINR(price)}
        </p>
        {product.sizes && product.sizes.length > 1 && (
          <p className={`mt-1 text-xs ${night ? "text-night-text/50" : "text-brown-faint"}`}>
            {product.sizes.map((s) => s.label).join(" · ")}
          </p>
        )}
      </div>
    </div>
  );
}
