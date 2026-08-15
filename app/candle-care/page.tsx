import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Candle Care",
  description: "How to get the most out of every Lumora candle — trimming, burning and storing.",
};

const tips = [
  {
    title: "Trim The Wick",
    body: "Trim to 5mm before every burn. A shorter wick means a cleaner flame and less soot.",
  },
  {
    title: "Let It Pool",
    body: "On the first burn, let the wax melt fully to the edges — usually 1.5–3 hours depending on size. This prevents tunnelling later on.",
  },
  {
    title: "Mind The Burn Time",
    body: "Avoid burning any candle for more than 3–4 hours at a stretch. Let it cool before relighting.",
  },
  {
    title: "Keep It Draft-Free",
    body: "Burn away from open windows, vents and fans — drafts cause uneven melting and a flickering, sooty flame.",
  },
  {
    title: "Store It Right",
    body: "Keep unlit candles somewhere cool and out of direct sunlight, especially in warmer months.",
  },
  {
    title: "Never Leave It Unattended",
    body: "Always burn on a heat-safe surface, within sight, and out of reach of children and pets.",
  },
];

export default function CandleCarePage() {
  return (
    <div>
      <div className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Care</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown">Candle Care</h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-brown-soft">
            A few small habits make every Lumora candle burn cleaner, longer and safer.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip, i) => (
            <Reveal key={tip.title} delay={i * 60}>
              <p className="font-serif-display text-2xl text-terracotta-deep/70">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 font-serif-display text-lg text-brown">{tip.title}</h2>
              <p className="mt-1.5 text-sm text-brown-soft">{tip.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
