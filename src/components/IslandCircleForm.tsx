"use client";

import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";

/**
 * No mailing-list service yet: joining sends the address to the team on WhatsApp.
 * Swap the submit handler for a real signup endpoint when there is one.
 */
export function IslandCircleForm() {
  return (
    <form
      className="mt-4 flex items-center rounded-full bg-cream p-1.5 pl-6 text-brown shadow-sm focus-within:ring-2 focus-within:ring-gold"
      onSubmit={(e) => {
        e.preventDefault();
        const email = new FormData(e.currentTarget).get("email");
        const text = `Hi! Please add me to the Island Circle for retreat updates: ${email}`;
        window.open(`${site.whatsapp}?text=${encodeURIComponent(String(text))}`, "_blank", "noopener");
      }}
    >
      <label htmlFor="island-circle-email" className="sr-only">
        Email address
      </label>
      <input
        id="island-circle-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        className="min-w-0 flex-1 bg-transparent py-2 text-base placeholder:text-brown/55 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Join the Island Circle (opens WhatsApp)"
        className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brown text-cream transition-colors duration-200 hover:bg-gold-deep"
      >
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    </form>
  );
}
