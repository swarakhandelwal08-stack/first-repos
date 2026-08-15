import type { Metadata } from "next";
import { ShopClient } from "@/components/shop/ShopClient";
import { products } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Shop All Candles",
  description: "Browse every Lumora candle — molded, jar, sand wax, soy wax, tea light, diya and oil. Filter by fragrance, size, occasion and more.",
};

export default function ShopPage() {
  return <ShopClient products={products} />;
}
