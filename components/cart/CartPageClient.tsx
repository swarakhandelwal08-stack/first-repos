"use client";

import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { useCartStore, cartTotal } from "@/lib/store/cart";

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function CartPageClient() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
        <h1 className="font-serif-display text-3xl text-brown">Your cart is quiet, for now.</h1>
        <p className="mt-3 text-sm text-brown-soft">Add a candle, a fragrance, a small ritual — it&apos;ll show up here.</p>
        <Link
          href="/shop"
          className="mt-8 rounded-full bg-brown px-8 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
      <h1 className="font-serif-display text-3xl text-brown">Your Cart</h1>

      <ul className="mt-10 divide-y divide-line">
        {items.map((item) => (
          <li key={item.lineId} className="flex gap-5 py-6">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-md bg-beige">
              <EditorialImage src={item.image.src} alt={item.image.alt} />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link href={`/products/${item.productSlug}`} className="font-serif-display text-lg text-brown hover:text-terracotta-deep">
                    {item.productName}
                  </Link>
                  <dl className="mt-1.5 space-y-0.5 text-xs text-brown-soft">
                    {item.choice.size && (
                      <div className="flex gap-1">
                        <dt className="text-brown-faint">Size:</dt>
                        <dd>{item.choice.size.label}</dd>
                      </div>
                    )}
                    {item.choice.colour && (
                      <div className="flex gap-1">
                        <dt className="text-brown-faint">Colour:</dt>
                        <dd>
                          {"custom" in item.choice.colour ? `Custom — ${item.choice.colour.description}` : item.choice.colour.name}
                        </dd>
                      </div>
                    )}
                    {item.choice.fragrance && (
                      <div className="flex gap-1">
                        <dt className="text-brown-faint">Fragrance:</dt>
                        <dd>
                          {"custom" in item.choice.fragrance
                            ? `Custom — ${item.choice.fragrance.description}`
                            : item.choice.fragrance.name}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
                <p className="shrink-0 text-sm font-medium text-brown">{formatINR(item.unitPrice * item.quantity)}</p>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center rounded-full border border-line">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center text-brown hover:text-terracotta-deep"
                  >
                    –
                  </button>
                  <span className="w-7 text-center text-sm">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center text-brown hover:text-terracotta-deep"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.lineId)}
                  className="text-xs text-brown-faint underline underline-offset-4 hover:text-terracotta-deep"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-end gap-4 border-t border-line pt-8">
        <div className="flex w-full max-w-xs items-center justify-between text-sm text-brown-soft">
          <span>Subtotal</span>
          <span className="font-serif-display text-xl text-brown">{formatINR(cartTotal(items))}</span>
        </div>
        <p className="text-xs text-brown-faint">Shipping and taxes calculated at checkout.</p>
        <button
          type="button"
          onClick={() =>
            alert(
              "Checkout isn't connected yet — this is the integration point for a payment gateway (e.g. Razorpay/Shopify Checkout).",
            )
          }
          className="w-full max-w-xs rounded-full bg-brown px-8 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
        >
          Checkout
        </button>
        <Link href="/shop" className="text-xs text-brown-soft underline underline-offset-4 hover:text-terracotta-deep">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
