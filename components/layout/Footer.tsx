import Link from "next/link";
import { footerColumns } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-brown-soft transition-colors hover:text-terracotta-deep"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif-display text-2xl tracking-[0.08em] text-brown">
              LUMORA <span className="text-terracotta-deep">by Swara</span>
            </p>
            <p className="mt-2 max-w-sm text-sm text-brown-soft">
              Handcrafted candles from Jaipur, made for the small moments that make a day feel like yours.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Lumora on Instagram"
                className="text-brown-soft transition-colors hover:text-terracotta-deep"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Lumora on Pinterest"
                className="text-brown-soft transition-colors hover:text-terracotta-deep"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 17c1-3 1.4-5 2-8m1.5 2.4c2 0 3.2-1.4 3.2-3.2 0-1.8-1.4-3-3.4-3-2.5 0-3.9 1.9-3.9 3.7 0 1 .4 1.9 1.2 2.3" strokeLinecap="round" />
                </svg>
              </a>
              <a
                href="mailto:lumorabyswara.in@gmail.com"
                aria-label="Email Lumora"
                className="text-brown-soft transition-colors hover:text-terracotta-deep"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <p className="text-sm text-brown-soft">lumorabyswara.in@gmail.com</p>
            <p className="text-xs text-brown-faint">© {new Date().getFullYear()} Lumora by Swara. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
