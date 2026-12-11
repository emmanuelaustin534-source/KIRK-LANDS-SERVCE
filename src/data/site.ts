/**
 * Global site settings. Change the phone, email, booking link and socials HERE only.
 * Every component reads from this file.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const siteConfig = {
  name: "Kirkland JP Services",
  shortName: "Kirkland JP",
  tagline: "Luxury Travel with Comfort & Class",
  description:
    "Premium airport transfers and private chauffeur service across California. Professional drivers, luxury vehicles and dependable service for every ride.",
  serviceAreaText: "Serving all of California with routes to and from major airports statewide.",

  /** Public site address, no trailing slash. Set NEXT_PUBLIC_SITE_URL in .env.local */
  url: rawSiteUrl.replace(/\/+$/, ""),

  /** Live booking link. All "Book Now" buttons open this in a new tab. */
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL?.trim() ||
    "https://customer.moovs.app/kirkkland-jp-services/new/info",

  /** Formspree form ID, e.g. "xyzabcde". Set NEXT_PUBLIC_FORMSPREE_ID in .env.local */
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim() || "",

  phoneDisplay: "(818) 212-1071",
  phoneHref: "tel:+18182121071",
  phoneE164: "+18182121071",

  email: "kirklandjpservices@gmail.com",
  emailHref: "mailto:kirklandjpservices@gmail.com",

  facebook: "https://www.facebook.com/people/Kirkland-JP-Services/61588852533265/",
  instagram: "https://www.instagram.com/kirklandjpservices",

  /** Switch the blog on or off with this one flag. */
  features: {
    blog: true,
  },

  /** Short non-numeric proof lines (no invented statistics). */
  trustItems: [
    { icon: "badge-check", label: "Licensed vehicles", text: "Properly licensed, every ride." },
    { icon: "user-round-check", label: "Professional drivers", text: "Courteous and well presented." },
    { icon: "sparkles", label: "Premium service", text: "Calm, polished, on time." },
    { icon: "zap", label: "Instant confirmation", text: "Know your ride is booked." },
  ] as const,

  /**
   * Why choose us. The first three come from the client's own claims.
   * The rest are [SUGGESTED]. OWNER_TO_CONFIRM
   */
  whyChoose: [
    {
      icon: "clock",
      title: "Punctual pickups",
      text: "Your chauffeur arrives on time and keeps the journey smooth.",
      suggested: false,
    },
    {
      icon: "user-round-check",
      title: "Professional drivers",
      text: "Experienced, courteous chauffeurs who put your comfort first.",
      suggested: false,
    },
    {
      icon: "car",
      title: "Luxury vehicles",
      text: "A clean, comfortable fleet for business, families and groups.",
      suggested: false,
    },
    // OWNER_TO_CONFIRM
    {
      icon: "plane",
      title: "Flight monitoring",
      text: "We keep an eye on your flight so your pickup stays on track.",
      suggested: true,
    },
    // OWNER_TO_CONFIRM
    {
      icon: "hand-heart",
      title: "Meet and greet",
      text: "Your chauffeur can meet you at arrivals and help with luggage.",
      suggested: true,
    },
    // OWNER_TO_CONFIRM
    {
      icon: "baby",
      title: "Child seats on request",
      text: "Ask when you book and we will arrange a suitable seat.",
      suggested: true,
    },
  ] as const,

  /** About page placeholders. OWNER_TO_CONFIRM: replace with the client's real story. */
  about: {
    // OWNER_TO_CONFIRM
    founderPlaceholder: "[Founder name and short story to be supplied by the client]",
    // OWNER_TO_CONFIRM
    teamPlaceholder: "[Team introductions to be supplied by the client]",
  },
} as const;

export type SiteConfig = typeof siteConfig;
