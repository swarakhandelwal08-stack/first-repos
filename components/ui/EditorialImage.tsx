"use client";

import Image from "next/image";
import { useState } from "react";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * The site-wide image slot. Drop a real file into /public at the given
 * `src` and it renders automatically; until then (or if the file 404s) it
 * falls back to a calm, on-brand placeholder labelled with the alt text,
 * so every image slot in the site is easy to find and swap later.
 */
export function EditorialImage({ src, alt, className, sizes, priority }: EditorialImageProps) {
  const [broken, setBroken] = useState(false);

  if (src && !broken) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        onError={() => setBroken(true)}
        className={`object-cover ${className ?? ""}`}
      />
    );
  }

  return (
    // Matches next/image's `fill` behaviour (absolutely positioned, filling
    // the nearest positioned ancestor) so swapping between the real image
    // and this placeholder never changes surrounding layout.
    <div
      className={`absolute inset-0 flex items-start justify-center overflow-hidden bg-gradient-to-br from-beige via-ivory to-cream pt-10 ${className ?? ""}`}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 20%, rgba(58,42,28,0.10), transparent 55%), radial-gradient(circle at 80% 85%, rgba(189,106,65,0.12), transparent 55%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-4 rounded-sm"
        style={{ border: "1px solid rgba(58,42,28,0.14)" }}
      />
      <span className="relative max-w-[75%] px-4 text-center font-serif-display text-xs italic leading-snug text-brown-faint/80">
        {alt}
      </span>
    </div>
  );
}
