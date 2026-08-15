import type { ReactNode } from "react";

export function LegalPage({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 sm:px-8">
      <h1 className="font-serif-display text-3xl text-brown sm:text-4xl">{title}</h1>
      {intro && <p className="mt-4 text-sm text-brown-soft">{intro}</p>}
      <div className="prose-legal mt-8 space-y-6 text-sm leading-relaxed text-brown-soft [&_h2]:font-serif-display [&_h2]:text-xl [&_h2]:text-brown [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
        {children}
      </div>
    </div>
  );
}
