import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Lumora by Swara.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">Get In Touch</p>
          <h1 className="mt-2 font-serif-display text-4xl text-brown">Contact Us</h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brown-soft">
            Questions about an order, a custom piece, or just want to say hello — we&apos;d love to hear from you.
          </p>

          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wide text-brown-faint">Email</dt>
              <dd className="mt-1 text-brown">
                <a href="mailto:lumorabyswara.in@gmail.com" className="hover:text-terracotta-deep">
                  lumorabyswara.in@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-brown-faint">Studio</dt>
              <dd className="mt-1 text-brown-soft">Jaipur, Rajasthan, India</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-brown-faint">Instagram</dt>
              <dd className="mt-1 text-brown">
                <a href="https://instagram.com" target="_blank" rel="noreferrer noopener" className="hover:text-terracotta-deep">
                  @lumorabyswara
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
