import type { Metadata } from "next";
import { Suspense } from "react";
import { FragranceBarClient } from "@/components/fragrance/FragranceBarClient";

export const metadata: Metadata = {
  title: "The Fragrance Bar",
  description: "Explore Lumora's fragrance library — nearly fifty scents organised into fruity, floral, musky, aquatic, woody, fresh, sweet and spiced families.",
};

export default function FragranceBarPage() {
  return (
    <Suspense fallback={null}>
      <FragranceBarClient />
    </Suspense>
  );
}
