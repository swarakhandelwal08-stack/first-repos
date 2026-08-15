import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { CustomOrderForm } from "@/components/forms/CustomOrderForm";

export const metadata: Metadata = {
  title: "Make It Yours",
  description: "Custom candles, bulk orders, weddings, return gifts, corporate gifting and events — tell us what you have in mind.",
};

const useCases = [
  { title: "Custom Candles", body: "Your own colour, fragrance and finish, made to order." },
  { title: "Weddings", body: "Favours, décor and table pieces sized to your guest list." },
  { title: "Return Gifts", body: "Thoughtful, bulk-friendly pieces your guests will actually keep." },
  { title: "Corporate Gifting", body: "Neutral, branding-friendly boxes for clients and teams." },
  { title: "Events & Parties", body: "Statement pieces for the table, the entrance, the whole room." },
  { title: "Bulk Orders", body: "Volume pricing for larger quantities — just tell us how many." },
];

export default function MakeItYoursPage() {
  return (
    <div>
      <div className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Custom · Bulk · Events</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown sm:text-5xl">Make It Yours</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-brown-soft">
            Custom colours, custom fragrances, custom quantities. Whatever the occasion, tell us what you have in
            mind and we&apos;ll work out the rest with you.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((u, i) => (
            <Reveal key={u.title} delay={i * 60} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="font-serif-display text-lg text-brown">{u.title}</h3>
              <p className="mt-2 text-sm text-brown-soft">{u.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 sm:px-8">
        <Reveal className="mb-10 text-center">
          <h2 className="font-serif-display text-2xl text-brown">Tell Us What You Have In Mind</h2>
          <p className="mt-2 text-sm text-brown-soft">
            The more detail you share, the faster we can put together a quotation.
          </p>
        </Reveal>
        <CustomOrderForm />
      </section>
    </div>
  );
}
