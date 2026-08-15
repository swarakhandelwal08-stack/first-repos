"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Integration point: wire this up to an email provider (Klaviyo, Mailchimp, etc.)
    // No request is sent yet — this only updates local UI state.
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
        <Reveal>
          <h2 className="font-serif-display text-3xl text-brown sm:text-4xl">Stay In The Glow</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-brown-soft">
            Receive new launches, seasonal collections, gifting ideas and little moments from Lumora.
          </p>

          {submitted ? (
            <p className="mt-8 font-serif-display text-lg text-terracotta-deep">
              You&apos;re on the list. See you in the inbox.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Your email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-full border border-line bg-paper px-5 py-3.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-brown px-7 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
              >
                Sign Me Up
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
