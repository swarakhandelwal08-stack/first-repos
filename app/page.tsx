import { Hero } from "@/components/home/Hero";
import { BrandStatement } from "@/components/home/BrandStatement";
import { Bestsellers } from "@/components/home/Bestsellers";
import { ShopByCollection } from "@/components/home/ShopByCollection";
import { SandWaxFeature } from "@/components/home/SandWaxFeature";
import { CustomCandleSection } from "@/components/home/CustomCandleSection";
import { GiftingSection } from "@/components/home/GiftingSection";
import { OccasionsSection } from "@/components/home/OccasionsSection";
import { InstagramSection } from "@/components/home/InstagramSection";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStatement />
      <Bestsellers />
      <ShopByCollection />
      <SandWaxFeature />
      <CustomCandleSection />
      <GiftingSection />
      <OccasionsSection />
      <InstagramSection />
      <Newsletter />
    </>
  );
}
