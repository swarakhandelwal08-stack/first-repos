import { Reveal } from "@/components/ui/Reveal";

export function BrandStatement() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:px-8 sm:py-28">
      <Reveal>
        <p className="font-serif-display text-2xl leading-relaxed text-brown sm:text-3xl">
          You spend most of your day doing.
          <br />
          <span className="text-terracotta-deep">Lumora gives you a reason to stop, just for a while.</span>
        </p>
        <p className="mx-auto mt-6 max-w-lg text-sm text-brown-soft sm:text-base">
          A candle doesn&apos;t fix your day. It just gives it one small, unhurried minute that belongs entirely to you.
        </p>
      </Reveal>
    </section>
  );
}
