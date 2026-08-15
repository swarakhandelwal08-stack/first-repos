import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">404</p>
      <h1 className="mt-3 font-serif-display text-3xl text-brown">This page hasn&apos;t been lit yet.</h1>
      <p className="mt-3 text-sm text-brown-soft">
        The page you&apos;re looking for doesn&apos;t exist, or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" variant="primary">
          Back To Home
        </ButtonLink>
        <ButtonLink href="/shop" variant="outline">
          Shop Candles
        </ButtonLink>
      </div>
    </div>
  );
}
