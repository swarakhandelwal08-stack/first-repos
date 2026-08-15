# Lumora by Swara

A premium, editorial e-commerce site for Lumora by Swara — a handcrafted candle studio in Jaipur. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding real content

Nothing about products, images, fragrances or colours is hardcoded into the UI — everything renders from the data files below. To go from placeholder to launch-ready, edit data, then drop images into `/public`.

### Products, accessories & hampers — `lib/data/products.ts`

Each entry is a `Product` (see `lib/types.ts`). Key rules the UI already respects:

- **Sizes are optional and variable.** Omit `sizes` for a single fixed price, or give a product 1, 2, 3 or 4+ `SizeOption`s — the PDP renders exactly as many size buttons as you provide.
- **Colour and fragrance are opt-in per product.** Set `colours.allowed` / `fragrances.allowed` to `false` to hide that section entirely (this is how soy wax candles show fragrance-only, no colour picker). Set `customAllowed: true` to offer a "Custom Colour" / "Custom Fragrance" free-text option.
- `fragrances.optionIds` can be `"all"` (every fragrance in the library) or an explicit array of fragrance ids.
- Only fields that are present render — an accessory with no `waxType`/`burnTimeHours` simply skips those detail rows on its PDP.

### Images — image slots

Every image is referenced by a `/public`-relative path (e.g. `/images/products/terracotta-bloom-1.jpg`). Until a real file exists at that path, `components/ui/EditorialImage.tsx` shows an on-brand placeholder labelled with the image's alt text — so every open image slot is easy to find. Drop a real file at the same path and it swaps in automatically, no code changes needed.

### Fragrances — `lib/data/fragrances.ts`

Grouped by family (Fruity, Floral, Musky, Aquatic, Woody, Fresh, Sweet, Spiced) for the Fragrance Bar. Add a fragrance here and it's immediately selectable on every product whose `fragrances.optionIds` is `"all"` or includes its id.

### Colours — `lib/data/colours.ts`

The house colour palette (name + hex). Referenced by `colours.optionIds` on products.

### Collections — `lib/data/collections.ts`

Four kinds: product collections (`collections`), moods (`moodCollections`), occasions (`occasionCollections`) and styles (`styleCollections`). A collection page at `/collections/[slug]` resolves against all four automatically.

## Architecture

- `lib/types.ts` — the shared data model (`Product`, `Fragrance`, `Colour`, `Collection`, cart types).
- `lib/data/*` — all catalogue content.
- `lib/store/*` — client state (Zustand): cart, wishlist, UI (menu/search/lights).
- `components/product/VariantSelector.tsx` — the dynamic size/colour/fragrance/customisation-summary logic shared by the PDP and the Sand Wax landing page.
- `components/shop/ShopClient.tsx` — Shop All filters, sort and the Lights On/Off experience.

## Backend integration points

This is a complete frontend with no backend wired up yet. These spots are intentionally isolated and clearly marked so a real backend can be dropped in without touching surrounding UI:

- **Checkout** — `components/layout/CartDrawer.tsx` and `app/cart/page.tsx` (Checkout button) — needs a payment gateway (e.g. Razorpay, Shopify Checkout).
- **Custom/bulk enquiry form** — `components/forms/CustomOrderForm.tsx` — needs an endpoint to receive the form payload + up to 5 uploaded images and email/store the enquiry.
- **Contact form** — `components/forms/ContactForm.tsx`.
- **Newsletter signup** — `components/home/Newsletter.tsx` — needs an email provider (Klaviyo, Mailchimp, etc.).
- **Accounts** — `components/account/AccountPageClient.tsx` — Login/Sign Up/Forgot Password/Orders/Addresses are UI only; needs real auth (email/OTP or a provider like Supabase/Firebase Auth).

None of these currently send data anywhere — each shows a clear local confirmation state without claiming a request was sent.
