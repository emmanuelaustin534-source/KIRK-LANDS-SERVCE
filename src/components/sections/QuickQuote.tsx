"use client";

import type { FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { fleet } from "@/data/fleet";

const field =
  "h-12 w-full rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-white placeholder:text-navy-200 focus:bg-white/20 [color-scheme:dark]";

/** Small quick-quote strip in the hero. The booking itself finishes on the live booking page. */
export function QuickQuote() {
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.open(siteConfig.bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} aria-label="Quick quote" className="glass-dark grid gap-3 rounded-3xl p-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_1fr_auto] lg:items-end">
      <div>
        <label htmlFor="qq-pickup" className="mb-1 block text-xs font-semibold tracking-wide text-navy-100 uppercase">
          Pickup
        </label>
        <input id="qq-pickup" className={field} placeholder="Address or airport" autoComplete="off" />
      </div>
      <div>
        <label htmlFor="qq-dropoff" className="mb-1 block text-xs font-semibold tracking-wide text-navy-100 uppercase">
          Drop-off
        </label>
        <input id="qq-dropoff" className={field} placeholder="Address or airport" autoComplete="off" />
      </div>
      <div>
        <label htmlFor="qq-date" className="mb-1 block text-xs font-semibold tracking-wide text-navy-100 uppercase">
          Date
        </label>
        <input id="qq-date" type="date" className={field} />
      </div>
      <div>
        <label htmlFor="qq-vehicle" className="mb-1 block text-xs font-semibold tracking-wide text-navy-100 uppercase">
          Vehicle
        </label>
        <select id="qq-vehicle" className={field} defaultValue={fleet[0].slug}>
          {fleet.map((vehicle) => (
            <option key={vehicle.slug} value={vehicle.slug} className="text-ink">
              {vehicle.name}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 font-semibold text-navy-800 shadow-glow-orange hover:bg-accent-dark sm:col-span-2 lg:col-span-1"
      >
        Book Now
        <span className="sr-only"> (opens in a new tab)</span>
      </button>
    </form>
  );
}
