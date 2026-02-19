"use client";

import { useState, type FormEvent } from "react";

const serviceOptions = [
  "Web Development",
  "Branding & Design",
  "Video Production",
  "Social Media Management",
  "Content Creation",
  "Photography",
  "Drone Footage",
  "Multiple Services",
  "Not Sure Yet",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/20 bg-surface-light p-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <svg
            className="h-8 w-8 text-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
        <h3 className="mb-2 font-serif text-2xl font-bold">Message Sent!</h3>
        <p className="text-white/50">
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-white/5 bg-surface-light p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-white/60"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-white/60"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="organization"
            className="mb-2 block text-sm font-medium text-white/60"
          >
            Organization
          </label>
          <input
            type="text"
            id="organization"
            name="organization"
            className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
            placeholder="Your organization"
          />
        </div>
        <div>
          <label
            htmlFor="service"
            className="mb-2 block text-sm font-medium text-white/60"
          >
            Service Interested In
          </label>
          <select
            id="service"
            name="service"
            className="w-full appearance-none rounded-xl border border-white/10 bg-background px-4 py-3 text-white outline-none transition-colors focus:border-gold/50"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-white/60"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
          placeholder="Tell us about your project or organization..."
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-gold py-4 text-base font-semibold text-black transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 sm:w-auto sm:px-10"
      >
        Send Message
      </button>
    </form>
  );
}
