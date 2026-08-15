import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Placeholder content — replace with Lumora's final, legally reviewed privacy policy before launch."
    >
      <section>
        <h2>What We Collect</h2>
        <p>
          [Placeholder] When you browse, create an account, or place an order with Lumora by Swara, we may collect
          information such as your name, email address, phone number, shipping address and order history.
        </p>
      </section>
      <section>
        <h2>How We Use It</h2>
        <p>
          [Placeholder] Information collected is used to process orders, communicate with you about your purchase,
          and — where you&apos;ve opted in — to send marketing updates about new launches and collections.
        </p>
      </section>
      <section>
        <h2>Sharing</h2>
        <p>
          [Placeholder] We do not sell customer data. Information may be shared with service providers strictly
          for the purpose of fulfilling orders (e.g. courier partners, payment processors).
        </p>
      </section>
      <section>
        <h2>Your Choices</h2>
        <p>
          [Placeholder] You may request access to, correction of, or deletion of your personal data by contacting
          us at lumorabyswara.in@gmail.com.
        </p>
      </section>
    </LegalPage>
  );
}
