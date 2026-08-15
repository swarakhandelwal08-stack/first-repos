"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCartStore, cartTotal } from "@/lib/store/cart";
import { EditorialImage } from "@/components/ui/EditorialImage";

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-500 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={close}
        className="absolute inset-0 bg-brown/40 backdrop-blur-sm"
      />
      <aside
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-serif-display text-xl text-brown">Your Cart</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center text-brown hover:text-terracotta-deep"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <p className="font-serif-display text-lg text-brown">Your cart is quiet, for now.</p>
              <p className="max-w-xs text-sm text-brown-soft">
                Add a candle, a fragrance, a small ritual — it&apos;ll show up here.
              </p>
              <Link
                href="/shop"
                onClick={close}
                className="mt-2 rounded-full bg-brown px-6 py-3 text-xs font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={item.lineId} className="flex gap-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-beige">
                    <EditorialImage src={item.image.src} alt={item.image.alt} />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif-display text-base leading-tight text-brown">{item.productName}</p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.lineId)}
                        aria-label={`Remove ${item.productName} from cart`}
                        className="text-brown-faint transition-colors hover:text-terracotta-deep"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
                          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                    <dl className="mt-1 space-y-0.5 text-xs text-brown-soft">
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
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-line">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-brown hover:text-terracotta-deep"
                        >
                          –
                        </button>
                        <span className="w-6 text-center text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-brown hover:text-terracotta-deep"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-medium text-brown">{formatINR(item.unitPrice * item.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-6">
            <div className="mb-4 flex items-center justify-between text-sm text-brown-soft">
              <span>Subtotal</span>
              <span className="font-serif-display text-lg text-brown">{formatINR(cartTotal(items))}</span>
            </div>
            <p className="mb-4 text-xs text-brown-faint">Shipping and taxes calculated at checkout.</p>
            <button
              type="button"
              className="w-full rounded-full bg-brown px-6 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
              onClick={() =>
                alert(
                  "Checkout isn't connected yet — this is the integration point for a payment gateway (e.g. Razorpay/Shopify Checkout).",
                )
              }
            >
              Checkout
            </button>
            <Link
              href="/cart"
              onClick={close}
              className="mt-3 block text-center text-xs font-medium text-brown-soft underline underline-offset-4 hover:text-terracotta-deep"
            >
              View full cart
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
