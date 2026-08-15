import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your Lumora cart.",
};

export default function CartPage() {
  return <CartPageClient />;
}
