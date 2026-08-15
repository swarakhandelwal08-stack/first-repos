"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useUIStore } from "@/lib/store/ui";
import { navGroups } from "@/lib/nav";
import { moodCollections, occasionCollections, styleCollections } from "@/lib/data/collections";

export function MenuOverlay() {
  const isOpen = useUIStore((s) => s.isMenuOpen);
  const closeMenu = useUIStore((s) => s.closeMenu);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeMenu]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-500 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={closeMenu}
        className="absolute inset-0 bg-brown/40 backdrop-blur-sm"
      />
      <nav
        aria-label="Main navigation"
        className={`absolute left-0 top-0 h-full w-full max-w-md overflow-y-auto bg-paper px-7 py-6 shadow-2xl transition-transform duration-500 sm:px-10 sm:py-8 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <span className="font-serif-display text-lg tracking-[0.1em] text-brown">Menu</span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center text-brown hover:text-terracotta-deep"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="space-y-9">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
                {group.title}
              </p>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="font-serif-display text-xl text-brown transition-colors hover:text-terracotta-deep"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
              Shop by Mood
            </p>
            <div className="flex flex-wrap gap-2">
              {moodCollections.map((m) => (
                <Link
                  key={m.slug}
                  href={`/collections/${m.slug}`}
                  onClick={closeMenu}
                  className="rounded-full border border-line px-3.5 py-1.5 text-xs text-brown-soft transition-colors hover:border-terracotta-deep hover:text-terracotta-deep"
                >
                  {m.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
              Shop by Occasion
            </p>
            <div className="flex flex-wrap gap-2">
              {occasionCollections.map((o) => (
                <Link
                  key={o.slug}
                  href={`/collections/${o.slug}`}
                  onClick={closeMenu}
                  className="rounded-full border border-line px-3.5 py-1.5 text-xs text-brown-soft transition-colors hover:border-terracotta-deep hover:text-terracotta-deep"
                >
                  {o.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
              Shop by Style
            </p>
            <div className="flex flex-wrap gap-2">
              {styleCollections.map((s) => (
                <Link
                  key={s.slug}
                  href={`/collections/${s.slug}`}
                  onClick={closeMenu}
                  className="rounded-full border border-line px-3.5 py-1.5 text-xs text-brown-soft transition-colors hover:border-terracotta-deep hover:text-terracotta-deep"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
