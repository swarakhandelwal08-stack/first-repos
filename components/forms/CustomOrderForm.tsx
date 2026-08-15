"use client";

import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

const MAX_IMAGES = 5;

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  pieceCount: string;
  budget: string;
  city: string;
  pincode: string;
  candleType: string;
  size: string;
  colour: string;
  fragrance: string;
  quantity: string;
  customisationNotes: string;
  message: string;
}

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  pieceCount: "",
  budget: "",
  city: "",
  pincode: "",
  candleType: "",
  size: "",
  colour: "",
  fragrance: "",
  quantity: "",
  customisationNotes: "",
  message: "",
};

function Field({
  label,
  htmlFor,
  children,
  required,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium text-brown-soft">
        {label} {required && <span className="text-terracotta-deep">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-md border border-line bg-paper px-4 py-2.5 text-sm text-brown placeholder:text-brown-faint focus:border-brown focus:outline-none";

export function CustomOrderForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [images, setImages] = useState<File[]>([]);
  const [imageError, setImageError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleFiles(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const combined = [...images, ...files];
    if (combined.length > MAX_IMAGES) {
      setImageError(`You can upload up to ${MAX_IMAGES} reference images.`);
      setImages(combined.slice(0, MAX_IMAGES));
    } else {
      setImageError("");
      setImages(combined);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeImage(index: number) {
    setImages((imgs) => imgs.filter((_, i) => i !== index));
    setImageError("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // ---- BACKEND INTEGRATION POINT ----
    // No request is sent from here. In production, this is where the form
    // payload (`form` + `images`) should be POSTed to an endpoint that
    // emails/stores the enquiry (e.g. `/api/enquiries`, a serverless
    // function, or a headless form service). Nothing is sent to
    // Lumora yet — this only updates local UI state.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-ivory/70 p-10 text-center">
        <h3 className="font-serif-display text-2xl text-brown">Thank you. We&apos;ve received your request.</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-brown-soft">
          Lumora will review your requirements and come back to you with a quotation shortly. This form isn&apos;t
          connected to email yet — until a backend is wired up, submissions aren&apos;t actually sent anywhere.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <fieldset className="space-y-5">
        <legend className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
          Personal Details
        </legend>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Full Name" htmlFor="fullName" required>
            <input
              id="fullName"
              required
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Email" htmlFor="email" required>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Phone Number" htmlFor="phone" required>
            <input
              id="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
          Event Details
        </legend>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Type of Event" htmlFor="eventType">
            <input
              id="eventType"
              placeholder="Wedding, birthday, corporate…"
              value={form.eventType}
              onChange={(e) => update("eventType", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Event Date" htmlFor="eventDate">
            <input
              id="eventDate"
              type="date"
              value={form.eventDate}
              onChange={(e) => update("eventDate", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Number of Pieces Required" htmlFor="pieceCount">
            <input
              id="pieceCount"
              inputMode="numeric"
              value={form.pieceCount}
              onChange={(e) => update("pieceCount", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Approximate Budget" htmlFor="budget">
            <input
              id="budget"
              placeholder="e.g. ₹15,000 – ₹25,000"
              value={form.budget}
              onChange={(e) => update("budget", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Delivery City" htmlFor="city">
            <input id="city" value={form.city} onChange={(e) => update("city", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Delivery Pincode" htmlFor="pincode">
            <input
              id="pincode"
              inputMode="numeric"
              value={form.pincode}
              onChange={(e) => update("pincode", e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
          Candle Requirements
        </legend>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="What type of candle are you looking for?" htmlFor="candleType">
            <input
              id="candleType"
              placeholder="Molded, jar, sand wax, tea light…"
              value={form.candleType}
              onChange={(e) => update("candleType", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Preferred Size" htmlFor="size">
            <input id="size" value={form.size} onChange={(e) => update("size", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Preferred Colour" htmlFor="colour">
            <input id="colour" value={form.colour} onChange={(e) => update("colour", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Preferred Fragrance" htmlFor="fragrance">
            <input
              id="fragrance"
              value={form.fragrance}
              onChange={(e) => update("fragrance", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Quantity" htmlFor="quantity">
            <input
              id="quantity"
              inputMode="numeric"
              value={form.quantity}
              onChange={(e) => update("quantity", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Any customisation requirements?" htmlFor="customisationNotes">
            <input
              id="customisationNotes"
              value={form.customisationNotes}
              onChange={(e) => update("customisationNotes", e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-brown-faint">
          Reference Images
        </legend>
        <label htmlFor="reference-images" className="block text-xs text-brown-soft">
          Upload reference images. Maximum {MAX_IMAGES} files.
        </label>
        <input
          id="reference-images"
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          disabled={images.length >= MAX_IMAGES}
          className="block w-full text-sm text-brown-soft file:mr-4 file:rounded-full file:border-0 file:bg-brown file:px-4 file:py-2 file:text-xs file:font-semibold file:text-cream hover:file:bg-terracotta-deep disabled:opacity-50"
        />
        {imageError && <p className="text-xs text-terracotta-deep">{imageError}</p>}
        {images.length > 0 && (
          <ul className="flex flex-wrap gap-3 pt-2">
            {images.map((file, i) => (
              <li key={`${file.name}-${i}`} className="relative">
                <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-md border border-line bg-beige text-[0.6rem] text-brown-soft">
                  {file.name.length > 14 ? `${file.name.slice(0, 12)}…` : file.name}
                </span>
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  aria-label={`Remove ${file.name}`}
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brown text-cream"
                >
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </fieldset>

      <fieldset>
        <Field label="Tell us a little more about what you have in mind." htmlFor="message">
          <textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </Field>
      </fieldset>

      <button
        type="submit"
        className="w-full rounded-full bg-brown px-8 py-4 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-terracotta-deep sm:w-auto"
      >
        Send Enquiry
      </button>
    </form>
  );
}
