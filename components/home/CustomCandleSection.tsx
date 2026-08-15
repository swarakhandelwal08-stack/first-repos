import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const steps = ["Choose the candle", "Choose the colour", "Choose the fragrance", "Make it yours"];

export function CustomCandleSection() {
  return (
    <section className="bg-brown text-cream">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="font-serif-display text-3xl sm:text-4xl">Made A Little More Yours.</h2>
          <ol className="mx-auto mt-8 flex max-w-2xl flex-col flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-cream/85 sm:flex-row">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cream/40 text-xs">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ButtonLink href="/make-it-yours" variant="outline-light">
              Customise Your Candle
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
