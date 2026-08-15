import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="Placeholder content — replace with Lumora's final, legally reviewed terms before launch."
    >
      <section>
        <h2>Using This Site</h2>
        <p>
          [Placeholder] By browsing or purchasing from lumorabyswara.com, you agree to these terms. Lumora reserves
          the right to update product availability, pricing and policies at any time.
        </p>
      </section>
      <section>
        <h2>Orders & Pricing</h2>
        <p>
          [Placeholder] All prices are listed in INR and are subject to change without notice. Custom, bulk and
          event orders are confirmed via a separate quotation shared after enquiry.
        </p>
      </section>
      <section>
        <h2>Handcrafted Products</h2>
        <p>
          [Placeholder] Because every piece is hand-poured and hand-finished, slight variations in colour, texture
          and shape between units are expected and are not considered defects.
        </p>
      </section>
      <section>
        <h2>Custom Order Terms</h2>
        <p>
          [Placeholder] Custom and bulk orders may require an advance deposit and a minimum lead time. Specific
          terms will be shared with your quotation.
        </p>
      </section>
    </LegalPage>
  );
}
