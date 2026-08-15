import type { Metadata } from "next";
import { Fraunces, Manrope, Caveat } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MenuOverlay } from "@/components/layout/MenuOverlay";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lumorabyswara.com"),
  title: {
    default: "Lumora by Swara — Handcrafted Candles from Jaipur",
    template: "%s — Lumora by Swara",
  },
  description:
    "Handcrafted candles, sand wax, soy wax and gifting hampers from Jaipur. Lumora by Swara makes small, warm moments — designed, poured and finished by hand.",
  openGraph: {
    title: "Lumora by Swara — Handcrafted Candles from Jaipur",
    description:
      "Handcrafted candles, sand wax, soy wax and gifting hampers from Jaipur, designed for small everyday rituals.",
    siteName: "Lumora by Swara",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${caveat.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-cream text-brown antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brown focus:px-5 focus:py-2.5 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <MenuOverlay />
        <CartDrawer />
        <SearchOverlay />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
