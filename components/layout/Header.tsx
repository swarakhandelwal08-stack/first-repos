"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useUIStore } from "@/lib/store/ui";
import { useCartStore, cartCount } from "@/lib/store/cart";
import { useWishlistStore } from "@/lib/store/wishlist";

function IconButton({
  label,
  onClick,
  href,
  count,
  children,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  count?: number;
  children: ReactNode;
}) {
  const inner = (
    <span className="relative flex h-9 w-9 items-center justify-center text-brown transition-colors hover:text-terracotta-deep">
      {children}
      {!!count && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-terracotta-deep px-1 text-[0.6rem] font-semibold text-cream">
          {count}
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label={label}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" aria-label={label} onClick={onClick}>
      {inner}
    </button>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const openMenu = useUIStore((s) => s.openMenu);
  const openSearch = useUIStore((s) => s.openSearch);
  const openCart = useCartStore((s) => s.open);
  const items = useCartStore((s) => s.items);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur transition-[padding] duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex flex-1 items-center gap-2">
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            className="flex h-9 w-9 items-center justify-center text-brown transition-colors hover:text-terracotta-deep"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <Link
          href="/"
          className={`flex-1 text-center font-serif-display tracking-[0.14em] text-brown transition-all duration-300 ${
            scrolled ? "text-base sm:text-lg" : "text-lg sm:text-xl"
          }`}
        >
          LUMORA <span className="text-terracotta-deep">by Swara</span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
          <IconButton label="Search" onClick={openSearch}>
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" strokeLinecap="round" />
            </svg>
          </IconButton>
          <IconButton label="Account" href="/account">
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <circle cx="12" cy="8" r="3.5" />
              <path d="M4.5 20c1.6-3.6 5-5.5 7.5-5.5s5.9 1.9 7.5 5.5" strokeLinecap="round" />
            </svg>
          </IconButton>
          <span className="hidden sm:inline-flex">
            <IconButton label="Wishlist" href="/wishlist" count={wishlistCount}>
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.6}>
                <path d="M12 20.5s-7.5-4.6-9.8-9.2C.6 7.7 2.4 4.5 5.6 4c2-.3 3.7.6 4.9 2.2C11.7 4.6 13.4 3.7 15.4 4c3.2.5 5 3.7 3.4 7.3-2.3 4.6-9.8 9.2-9.8 9.2Z" strokeLinejoin="round" />
              </svg>
            </IconButton>
          </span>
          <IconButton label="Cart" onClick={openCart} count={cartCount(items)}>
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
            </svg>
          </IconButton>
        </div>
      </div>
    </header>
  );
}
