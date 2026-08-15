import type { Metadata } from "next";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The story behind Lumora by Swara — a handcrafted candle studio in Jaipur, built around small, unhurried moments.",
};

export default function OurStoryPage() {
  return (
    <div>
      {/* SECTION 1 — THE BRAND */}
      <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden bg-beige">
        <EditorialImage src="/images/our-story/brand-hero.jpg" alt="Hands shaping a Lumora candle in the Jaipur studio" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-brown/65 via-brown/10 to-transparent" />
        <div className="relative flex h-full flex-col items-start justify-end px-6 pb-16 sm:px-12 sm:pb-20">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-cream/85">Our Story</p>
          <h1 className="max-w-xl font-serif-display text-4xl leading-tight text-cream sm:text-5xl">
            A candle studio built around one idea: everyone deserves a moment that&apos;s only theirs.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Why Lumora Exists</p>
            <h2 className="mt-2 font-serif-display text-3xl text-brown">Made For The In-Between Hours</h2>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              Lumora started with a simple observation — most of the day is spent doing something for someone
              else. Work, errands, other people&apos;s deadlines. What&apos;s often missing is a small, unhurried
              minute that belongs to no one but you.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              A candle can&apos;t give you more hours. But it can mark one as different from the rest — the light
              changes, the room slows down, and for a while, nothing else is asking for your attention.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Handcrafted, On Purpose</p>
            <h2 className="mt-2 font-serif-display text-3xl text-brown">Made By Hand, Not By Machine</h2>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              Every Lumora candle is poured, shaped and finished by hand in our Jaipur studio, in small batches.
              That means slight variations from piece to piece — a slightly different bloom, a texture that
              isn&apos;t perfectly even. We keep it that way on purpose.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              Jaipur shows up less in obvious motifs and more in materiality — the warm, sun-baked colour palette,
              the unhurried pace of small-batch craft, the belief that something made slowly is worth the wait.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2 — FOUNDER */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-beige lg:order-2">
            <EditorialImage src="/images/our-story/founder.jpg" alt="Swara, founder of Lumora by Swara, in the studio" />
          </Reveal>
          <Reveal className="lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">The Founder</p>
            <h2 className="mt-2 font-serif-display text-3xl text-brown">Swara</h2>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              Lumora began on a kitchen counter in Jaipur, with a single pot of wax and no real plan beyond
              wanting to make something with her hands after a day spent mostly in front of a screen.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              Candles stuck because they&apos;re unusually honest objects — you can&apos;t rush a pour, you
              can&apos;t fake a fragrance, and you find out immediately if something isn&apos;t right. That
              honesty is what Lumora tries to hold on to as it grows from a one-person studio into a proper
              brand — the same care, just at a slightly larger table.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              Handcrafted, for Swara, was never about aesthetics alone. It was about making something slowly, in
              a world that mostly asks for fast.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3 — FOUNDER'S NOTE */}
      <section className="mx-auto max-w-3xl px-6 py-24 sm:px-8">
        <Reveal className="rounded-2xl border border-line bg-paper p-8 sm:p-12">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
            A Note From Swara
          </p>
          {/* EDITABLE: replace the paragraph below with the final founder's note. */}
          <p className="mt-6 font-hand text-2xl leading-relaxed text-terracotta-deep sm:text-3xl">
            Thank you for being here — really. This studio is still small, still figuring things out, and every
            candle that leaves it has had my hands on it at some point. I hope one of them finds its way into an
            ordinary evening of yours and makes it feel a little less ordinary. — Swara
          </p>
          <p className="mt-6 text-center text-xs text-brown-faint">
            [Editable text area — replace with the final founder&apos;s note before launch.]
          </p>
        </Reveal>

        <div className="mt-12 text-center">
          <ButtonLink href="/shop" variant="primary">
            Shop The Candles
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
