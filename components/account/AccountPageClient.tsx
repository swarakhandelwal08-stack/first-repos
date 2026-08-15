"use client";

import { useState } from "react";

type Tab = "login" | "signup" | "forgot" | "orders" | "details" | "addresses";

const tabs: { id: Tab; label: string }[] = [
  { id: "login", label: "Login" },
  { id: "signup", label: "Sign Up" },
  { id: "forgot", label: "Forgot Password" },
  { id: "orders", label: "My Orders" },
  { id: "details", label: "Account Details" },
  { id: "addresses", label: "Saved Addresses" },
];

const inputClass =
  "w-full rounded-md border border-line bg-paper px-4 py-2.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none";

export function AccountPageClient() {
  const [tab, setTab] = useState<Tab>("login");

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <h1 className="font-serif-display text-3xl text-brown">Account</h1>
      <p className="mt-2 max-w-lg text-sm text-brown-soft">
        Account creation isn&apos;t connected to a backend yet — this is the interface Lumora will wire up to
        real authentication (email/OTP or a provider like Firebase/Supabase Auth).
      </p>

      <div className="thin-scroll mt-8 flex gap-2 overflow-x-auto border-b border-line pb-px">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-current={tab === t.id}
            className={`shrink-0 whitespace-nowrap border-b-2 px-3 pb-3 text-sm transition-colors ${
              tab === t.id ? "border-brown text-brown" : "border-transparent text-brown-faint hover:text-brown-soft"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="pt-8">
        {tab === "login" && (
          <form className="max-w-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-xs text-brown-soft">
                Email
              </label>
              <input id="login-email" type="email" className={inputClass} />
            </div>
            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-xs text-brown-soft">
                Password
              </label>
              <input id="login-password" type="password" className={inputClass} />
            </div>
            <button type="submit" className="w-full rounded-full bg-brown px-6 py-3 text-sm font-semibold text-cream hover:bg-terracotta-deep">
              Log In
            </button>
            <button type="button" onClick={() => setTab("forgot")} className="text-xs text-brown-soft underline underline-offset-4">
              Forgot your password?
            </button>
          </form>
        )}

        {tab === "signup" && (
          <form className="max-w-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="signup-name" className="mb-1.5 block text-xs text-brown-soft">
                Full Name
              </label>
              <input id="signup-name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="signup-email" className="mb-1.5 block text-xs text-brown-soft">
                Email
              </label>
              <input id="signup-email" type="email" className={inputClass} />
            </div>
            <div>
              <label htmlFor="signup-password" className="mb-1.5 block text-xs text-brown-soft">
                Password
              </label>
              <input id="signup-password" type="password" className={inputClass} />
            </div>
            <button type="submit" className="w-full rounded-full bg-brown px-6 py-3 text-sm font-semibold text-cream hover:bg-terracotta-deep">
              Create Account
            </button>
          </form>
        )}

        {tab === "forgot" && (
          <form className="max-w-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
            <p className="text-sm text-brown-soft">Enter your email and we&apos;ll send a reset link, once this is connected.</p>
            <div>
              <label htmlFor="forgot-email" className="mb-1.5 block text-xs text-brown-soft">
                Email
              </label>
              <input id="forgot-email" type="email" className={inputClass} />
            </div>
            <button type="submit" className="w-full rounded-full bg-brown px-6 py-3 text-sm font-semibold text-cream hover:bg-terracotta-deep">
              Send Reset Link
            </button>
          </form>
        )}

        {tab === "orders" && (
          <div className="rounded-lg border border-dashed border-line p-10 text-center text-sm text-brown-soft">
            No orders yet — once checkout is connected, your order history will appear here.
          </div>
        )}

        {tab === "details" && (
          <form className="max-w-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="details-name" className="mb-1.5 block text-xs text-brown-soft">
                Full Name
              </label>
              <input id="details-name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="details-email" className="mb-1.5 block text-xs text-brown-soft">
                Email
              </label>
              <input id="details-email" type="email" className={inputClass} />
            </div>
            <div>
              <label htmlFor="details-phone" className="mb-1.5 block text-xs text-brown-soft">
                Phone
              </label>
              <input id="details-phone" type="tel" className={inputClass} />
            </div>
            <button type="submit" className="w-full rounded-full bg-brown px-6 py-3 text-sm font-semibold text-cream hover:bg-terracotta-deep">
              Save Changes
            </button>
          </form>
        )}

        {tab === "addresses" && (
          <div className="rounded-lg border border-dashed border-line p-10 text-center text-sm text-brown-soft">
            No saved addresses yet. Once an account backend is connected, addresses added at checkout will be
            saved here.
          </div>
        )}
      </div>
    </div>
  );
}
