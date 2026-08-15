import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Returns & Cancellation" };

export default function ReturnsPage() {
  return (
    <LegalPage
      title="Returns, Cancellation & Refunds"
      intro="Placeholder content — replace with Lumora's final returns and refund policy before launch."
    >
      <section>
        <h2>Returns</h2>
        <p>
          [Placeholder] Due to the handmade and often personalised nature of our candles, we currently accept
          returns only for items that arrive damaged or defective. Contact us within [X days] of delivery with
          photos of the issue.
        </p>
      </section>
      <section>
        <h2>Cancellations</h2>
        <p>
          [Placeholder] Orders may be cancelled before they enter production. Once a candle has been poured or a
          custom order has begun, it can no longer be cancelled.
        </p>
      </section>
      <section>
        <h2>Custom & Bulk Orders</h2>
        <p>
          [Placeholder] Custom, bulk and event orders are non-returnable once production has started, given their
          made-to-order nature.
        </p>
      </section>
      <section>
        <h2>Refunds</h2>
        <p>
          [Placeholder] Approved refunds are processed to the original payment method within [X business days].
        </p>
      </section>
    </LegalPage>
  );
}
