// Central product & catalogue data model for Lumora by Swara.
// This is the single source of truth the whole UI reads from — pages and
// components never hardcode product facts, they render whatever is present
// on the objects below. Add/remove/edit entries in lib/data/*.ts only.

export type ProductType =
  | "molded"
  | "jar"
  | "sand-wax"
  | "soy-wax"
  | "tea-light"
  | "diya"
  | "oil"
  | "accessory"
  | "hamper";

export type WaxType = "soy" | "paraffin" | "sand" | "gel" | "beeswax" | "mixed";

export type FragranceFamily =
  | "Fruity"
  | "Floral"
  | "Musky"
  | "Aquatic"
  | "Woody"
  | "Fresh"
  | "Sweet"
  | "Spiced";

export type FragranceIntensity = "light" | "medium" | "strong";

export interface Fragrance {
  id: string;
  name: string;
  family: FragranceFamily;
  description: string;
  notes: string[];
  intensity: FragranceIntensity;
  recommendedFor?: ProductType[];
}

export interface Colour {
  id: string;
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface SizeOption {
  id: string;
  label: string;
  weightGrams?: number;
  price: number;
  compareAtPrice?: number;
  sku?: string;
  stock?: number;
}

export interface ColourOptions {
  allowed: boolean;
  optionIds: string[]; // references Colour.id in lib/data/colours.ts
  customAllowed: boolean;
}

export interface FragranceOptions {
  allowed: boolean;
  optionIds: string[] | "all"; // "all" = every fragrance in the library
  customAllowed: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  type: ProductType;
  collections: string[]; // Collection.slug references
  description: string;
  images: ProductImage[];
  /** Base/single price. Used directly when sizes is absent. */
  price: number;
  compareAtPrice?: number;
  sizes?: SizeOption[];
  waxType?: WaxType;
  colours?: ColourOptions;
  fragrances?: FragranceOptions;
  burnTimeHours?: string;
  dimensions?: string;
  careInstructions?: string;
  materials?: string[];
  productNotes?: string;
  stock?: number;
  bestseller?: boolean;
  newArrival?: boolean;
  occasionTags?: string[];
  styleTags?: string[];
  moodTags?: string[];
  /** For hampers: what's inside the box. */
  contents?: string[];
}

export type CollectionKind = "product" | "mood" | "occasion" | "style";

export interface Collection {
  slug: string;
  name: string;
  description: string;
  image: ProductImage;
  kind: CollectionKind;
}

export interface CustomisationChoice {
  size?: SizeOption;
  colour?: Colour | { custom: true; description: string };
  fragrance?: Fragrance | { custom: true; description: string };
}

export interface CartLineItem {
  lineId: string;
  productId: string;
  productSlug: string;
  productName: string;
  image: ProductImage;
  quantity: number;
  unitPrice: number;
  choice: CustomisationChoice;
}
