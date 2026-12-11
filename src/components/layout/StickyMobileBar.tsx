import { Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

/** Sticky Call and Book Now bar. Phones and small tablets only. */
export function StickyMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[65] border-t border-white/15 bg-navy-800/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 text-base font-semibold text-white active:scale-[0.98]"
        >
          <Phone className="size-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={siteConfig.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-full bg-accent text-base font-semibold text-navy-800 active:scale-[0.98]"
        >
          Book Now
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
