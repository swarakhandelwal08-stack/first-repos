import type { Metadata } from "next";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about Lumora candles, customisation, shipping and care.",
};

const faqs = [
  {
    question: "Are Lumora candles handmade?",
    answer:
      "Yes — every candle is poured, shaped and finished by hand in our Jaipur studio, in small batches. Slight variations between pieces are part of the process, not a flaw.",
  },
  {
    question: "Can I customise the colour and fragrance?",
    answer:
      "Most of our molded, jar and sand wax candles can be customised by colour and fragrance. Soy wax candles come in a single colour and are customised by fragrance only, since the wax itself doesn't take dye well.",
  },
  {
    question: "How does the Sand Wax Candle work?",
    answer:
      "Sand wax is a fine, granular wax you shape by hand into any vessel — pour it, press it, set the wick, and light it. Once it's spent, you can reheat and reshape the wax again. Visit the Sand Wax page for full details.",
  },
  {
    question: "Do you take bulk or wedding orders?",
    answer:
      "Yes. Visit the Make It Yours page to share your event details, quantities and preferences, and we'll follow up with a quotation.",
  },
  {
    question: "How long does a candle burn for?",
    answer:
      "Burn time varies by size and format — you'll find an estimated burn time listed on each product page.",
  },
  {
    question: "How do I take care of my candle?",
    answer: "Trim the wick, avoid drafts, and never leave it burning unattended. See our Candle Care page for the full list.",
  },
  {
    question: "What's your shipping and returns policy?",
    answer: "Details are on our Shipping & Delivery and Returns & Cancellation pages.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Help</p>
      <h1 className="mt-2 font-serif-display text-4xl text-brown">Frequently Asked Questions</h1>
      <div className="mt-10">
        <FaqAccordion items={faqs} />
      </div>
    </div>
  );
}
