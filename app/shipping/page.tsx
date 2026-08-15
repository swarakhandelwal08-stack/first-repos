import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Shipping & Delivery" };

export default function ShippingPage() {
  return (
    <LegalPage
      title="Shipping & Delivery"
      intro="Placeholder content — replace with Lumora's actual shipping partners, timelines and rates before launch."
    >
      <section>
        <h2>Processing Time</h2>
        <p>
          [Placeholder] Because every candle is made to order in small batches, please allow [X business days] for
          your order to be prepared before it ships.
        </p>
      </section>
      <section>
        <h2>Delivery Timelines</h2>
        <p>
          [Placeholder] Standard delivery within India typically takes [X–Y business days] from dispatch, depending
          on your location.
        </p>
      </section>
      <section>
        <h2>Shipping Charges</h2>
        <p>[Placeholder] Shipping rates are calculated at checkout based on order value and delivery location.</p>
      </section>
      <section>
        <h2>Fragile Items</h2>
        <p>
          [Placeholder] All candles are packed with protective materials suited to their shape and weight. If your
          order arrives damaged, contact us within [X days] of delivery.
        </p>
      </section>
    </LegalPage>
  );
}
