"use client";

import { useState, type FormEvent } from "react";

const inputClass =
  "w-full rounded-md border border-line bg-paper px-4 py-2.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Integration point: send this payload to an email/helpdesk endpoint.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-ivory/70 p-10 text-center">
        <h3 className="font-serif-display text-2xl text-brown">Thank you for reaching out.</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm text-brown-soft">
          We&apos;ll get back to you soon. (This form isn&apos;t connected to email yet — no message has actually
          been sent.)
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs text-brown-soft">
            Name
          </label>
          <input id="contact-name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs text-brown-soft">
            Email
          </label>
          <input id="contact-email" type="email" required className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs text-brown-soft">
          Subject
        </label>
        <input id="contact-subject" className={inputClass} />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs text-brown-soft">
          Message
        </label>
        <textarea id="contact-message" rows={5} required className={`${inputClass} resize-none`} />
      </div>
      <button
        type="submit"
        className="rounded-full bg-brown px-8 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
      >
        Send Message
      </button>
    </form>
  );
}
