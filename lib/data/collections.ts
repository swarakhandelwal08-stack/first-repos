import type { Collection } from "@/lib/types";

// Shop-by-collection architecture. `kind: "product"` collections group
// products by what they are; "mood" / "occasion" / "style" group products by
// customer intent (see Product.moodTags / occasionTags / styleTags). Add or
// remove entries freely — nothing else in the UI needs to change.
export const collections: Collection[] = [
  {
    slug: "molded-candles",
    name: "Molded Candles",
    description: "Sculptural, made-in-a-mould shapes — the most customisable of the range.",
    image: { src: "/images/collections/molded.jpg", alt: "Molded candle collection" },
    kind: "product",
  },
  {
    slug: "jar-candles",
    name: "Jar Candles",
    description: "Slow-burning, everyday jars for the corners you sit in most.",
    image: { src: "/images/collections/jar.jpg", alt: "Jar candle collection" },
    kind: "product",
  },
  {
    slug: "sand-wax",
    name: "Sand Wax Candles",
    description: "Our signature texture — wax that pours, moulds and reuses like sand.",
    image: { src: "/images/collections/sand-wax.jpg", alt: "Sand wax candle collection" },
    kind: "product",
  },
  {
    slug: "soy-wax",
    name: "Soy Wax Candles",
    description: "Clean-burning single-colour soy, chosen by fragrance alone.",
    image: { src: "/images/collections/soy-wax.jpg", alt: "Soy wax candle collection" },
    kind: "product",
  },
  {
    slug: "everyday-candles",
    name: "Everyday Candles",
    description: "Unfussy pieces for a Tuesday that needs a little more warmth.",
    image: { src: "/images/collections/everyday.jpg", alt: "Everyday candle collection" },
    kind: "product",
  },
  {
    slug: "statement-candles",
    name: "Statement Candles",
    description: "Larger, sculptural pieces built to be the centre of a table.",
    image: { src: "/images/collections/statement.jpg", alt: "Statement candle collection" },
    kind: "product",
  },
  {
    slug: "gifting",
    name: "Gifting",
    description: "Ready-to-give pieces, no wrapping paper required.",
    image: { src: "/images/collections/gifting.jpg", alt: "Gifting collection" },
    kind: "product",
  },
  {
    slug: "festive",
    name: "Festive",
    description: "Tea lights, diyas and oil candles for the season ahead.",
    image: { src: "/images/collections/festive.jpg", alt: "Festive collection" },
    kind: "product",
  },
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    description: "The latest from the Lumora studio.",
    image: { src: "/images/collections/new-arrivals.jpg", alt: "New arrivals collection" },
    kind: "product",
  },
  {
    slug: "bestsellers",
    name: "Bestsellers",
    description: "The ones people keep coming back for.",
    image: { src: "/images/collections/bestsellers.jpg", alt: "Bestsellers collection" },
    kind: "product",
  },
];

export const moodCollections: Collection[] = [
  {
    slug: "slow-down",
    name: "Slow Down",
    description: "For the evening you finally sit still.",
    image: { src: "/images/moods/slow-down.jpg", alt: "Slow down mood" },
    kind: "mood",
  },
  {
    slug: "romantic-evenings",
    name: "Romantic Evenings",
    description: "Low light, good company.",
    image: { src: "/images/moods/romantic-evenings.jpg", alt: "Romantic evenings mood" },
    kind: "mood",
  },
  {
    slug: "cozy-corners",
    name: "Cozy Corners",
    description: "For the reading chair and the window seat.",
    image: { src: "/images/moods/cozy-corners.jpg", alt: "Cozy corners mood" },
    kind: "mood",
  },
  {
    slug: "fresh-and-energising",
    name: "Fresh & Energising",
    description: "For mornings that need a head start.",
    image: { src: "/images/moods/fresh-energising.jpg", alt: "Fresh and energising mood" },
    kind: "mood",
  },
  {
    slug: "calm-and-comfort",
    name: "Calm & Comfort",
    description: "For the days that ran a little long.",
    image: { src: "/images/moods/calm-comfort.jpg", alt: "Calm and comfort mood" },
    kind: "mood",
  },
  {
    slug: "make-it-special",
    name: "Make It Special",
    description: "For the ordinary Tuesday that deserves better.",
    image: { src: "/images/moods/make-it-special.jpg", alt: "Make it special mood" },
    kind: "mood",
  },
];

export const occasionCollections: Collection[] = [
  {
    slug: "birthday",
    name: "Birthday",
    description: "A small ritual for another year.",
    image: { src: "/images/occasions/birthday.jpg", alt: "Birthday occasion" },
    kind: "occasion",
  },
  {
    slug: "housewarming",
    name: "Housewarming",
    description: "For the first flame in a new home.",
    image: { src: "/images/occasions/housewarming.jpg", alt: "Housewarming occasion" },
    kind: "occasion",
  },
  {
    slug: "wedding",
    name: "Wedding",
    description: "Favours and décor, made by hand.",
    image: { src: "/images/occasions/wedding.jpg", alt: "Wedding occasion" },
    kind: "occasion",
  },
  {
    slug: "return-gifts",
    name: "Return Gifts",
    description: "Thoughtful, not throwaway.",
    image: { src: "/images/occasions/return-gifts.jpg", alt: "Return gifts occasion" },
    kind: "occasion",
  },
  {
    slug: "festive",
    name: "Festive",
    description: "For the season of light.",
    image: { src: "/images/occasions/festive.jpg", alt: "Festive occasion" },
    kind: "occasion",
  },
  {
    slug: "diwali",
    name: "Diwali",
    description: "Diyas, tea lights and oil candles for the home.",
    image: { src: "/images/occasions/diwali.jpg", alt: "Diwali occasion" },
    kind: "occasion",
  },
  {
    slug: "just-because",
    name: "Just Because",
    description: "No occasion required.",
    image: { src: "/images/occasions/just-because.jpg", alt: "Just because occasion" },
    kind: "occasion",
  },
  {
    slug: "self-gifting",
    name: "Self-Gifting",
    description: "For the one who does the giving.",
    image: { src: "/images/occasions/self-gifting.jpg", alt: "Self-gifting occasion" },
    kind: "occasion",
  },
];

export const styleCollections: Collection[] = [
  {
    slug: "minimal",
    name: "Minimal",
    description: "Clean forms, quiet colour.",
    image: { src: "/images/styles/minimal.jpg", alt: "Minimal style" },
    kind: "style",
  },
  {
    slug: "playful",
    name: "Playful",
    description: "A little unexpected, on purpose.",
    image: { src: "/images/styles/playful.jpg", alt: "Playful style" },
    kind: "style",
  },
  {
    slug: "sculptural",
    name: "Sculptural",
    description: "Shapes that hold their own as objects.",
    image: { src: "/images/styles/sculptural.jpg", alt: "Sculptural style" },
    kind: "style",
  },
  {
    slug: "classic",
    name: "Classic",
    description: "Timeless forms that never feel dated.",
    image: { src: "/images/styles/classic.jpg", alt: "Classic style" },
    kind: "style",
  },
  {
    slug: "colourful",
    name: "Colourful",
    description: "Where the palette gets to speak.",
    image: { src: "/images/styles/colourful.jpg", alt: "Colourful style" },
    kind: "style",
  },
  {
    slug: "contemporary",
    name: "Contemporary",
    description: "New shapes for an old ritual.",
    image: { src: "/images/styles/contemporary.jpg", alt: "Contemporary style" },
    kind: "style",
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return [...collections, ...moodCollections, ...occasionCollections, ...styleCollections].find(
    (c) => c.slug === slug,
  );
}
