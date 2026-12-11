/**
 * Services. Airport Transfers, Corporate Travel and Private Chauffeur wording comes from the client.
 * Events and Special Occasions is [SUGGESTED]. OWNER_TO_CONFIRM
 * Lists such as "who it is for", "included" and the FAQs are [SUGGESTED]. OWNER_TO_CONFIRM
 */

import type { FleetSlug } from "./fleet";
import type { AirportSlug } from "./airports";

export type ServiceSlug =
  | "airport-transfers"
  | "corporate-travel"
  | "private-chauffeur"
  | "events-special-occasions";

export type HeroObject = "airport" | "corporate" | "chauffeur" | "events";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  icon: "plane" | "briefcase" | "key-round" | "party-popper";
  short: string;
  intro: string;
  heroObject: HeroObject;
  /** True when the whole service is not on the client's current site. */
  suggested: boolean;
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  whoFor: readonly string[];
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  included: readonly string[];
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  how: readonly string[];
  /** Events only: additional uses of Private Chauffeur. [SUGGESTED] OWNER_TO_CONFIRM */
  occasions?: readonly string[];
  vehicles: readonly FleetSlug[];
  airports: readonly AirportSlug[];
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  faqs: readonly ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
}

export const services: readonly Service[] = [
  {
    slug: "airport-transfers",
    name: "Airport Transfers",
    icon: "plane",
    short: "Private transfers to and from major California airports.",
    intro:
      "Arrive rested. Leave on time. Your chauffeur handles the route while you handle everything else.",
    heroObject: "airport",
    suggested: false,
    whoFor: [
      "Travellers who want a calm start or end to a trip",
      "Families and groups arriving together",
      "Business travellers with a tight schedule",
    ],
    included: [
      "Private, door-to-door transfer",
      "Professional driver",
      "Licensed, premium vehicle",
      "Instant confirmation",
    ],
    how: [
      "Book your transfer with your flight details.",
      "Receive instant confirmation.",
      "Meet your chauffeur and travel in comfort.",
    ],
    vehicles: ["premium-sedan", "luxury-suv", "executive-sprinter"],
    airports: ["lax", "vny", "sna", "lgb", "bur", "san", "psp"],
    faqs: [
      {
        question: "Can you pick me up when I land?",
        answer:
          "Yes. Share your flight details when you book and we will plan your pickup around your arrival.",
      },
      {
        question: "Do you serve all major California airports?",
        answer:
          "We serve LAX, Van Nuys, John Wayne, Long Beach, Hollywood Burbank, San Diego International and Palm Springs International.",
      },
      {
        question: "Which vehicle should I choose?",
        answer:
          "Choose the Premium Sedan for up to 3 passengers, the Luxury SUV for up to 6 and the Executive Sprinter for up to 12.",
      },
    ],
    seoTitle: "Airport Transfers in California",
    seoDescription:
      "Private airport transfers to and from major California airports. Professional drivers, luxury vehicles and punctual pickups from Kirkland JP Services.",
  },
  {
    slug: "corporate-travel",
    name: "Corporate Travel",
    icon: "briefcase",
    short: "Professional transportation for executives and business clients.",
    intro:
      "Dependable transport for people whose time matters. Polished, punctual and discreet.",
    heroObject: "corporate",
    suggested: false,
    whoFor: [
      "Executives and senior teams",
      "Business clients and visiting guests",
      "Companies that travel regularly",
    ],
    included: [
      "Professional, well-presented chauffeur",
      "Premium vehicles for individuals or teams",
      "Airport and point-to-point travel",
      "Instant confirmation",
    ],
    how: [
      "Tell us about your itinerary and team size.",
      "Receive confirmation and ride details.",
      "Your chauffeur arrives on time and keeps the day on schedule.",
    ],
    vehicles: ["premium-sedan", "executive-sprinter", "luxury-suv"],
    airports: ["lax", "bur", "vny", "sna", "san"],
    faqs: [
      {
        question: "Can you support regular business travel?",
        answer:
          "Yes. Contact us to discuss recurring trips and we will recommend a simple way to arrange them.",
      },
      {
        question: "Can you move a whole team together?",
        answer:
          "The Executive Sprinter carries up to 12 passengers, so a team can travel in one vehicle.",
      },
      {
        question: "How do I get a quote?",
        answer: "Use the quote request form or call us. Pricing is always provided as a quote.",
      },
    ],
    seoTitle: "Corporate Travel and Executive Chauffeur in California",
    seoDescription:
      "Professional chauffeur transportation for executives and business clients across California. Punctual, polished and discreet service from Kirkland JP Services.",
  },
  {
    slug: "private-chauffeur",
    name: "Private Chauffeur",
    icon: "key-round",
    short: "Luxury hourly and point-to-point service for any occasion.",
    intro:
      "Your own driver, on your schedule. Choose a single journey or keep a chauffeur with you for the day.",
    heroObject: "chauffeur",
    suggested: false,
    whoFor: [
      "Anyone who wants a driver for the day",
      "Guests visiting California",
      "People who prefer to arrive relaxed",
    ],
    included: [
      "Hourly or point-to-point service",
      "Professional chauffeur",
      "Luxury vehicle of your choice",
      "Flexible planning for your day",
    ],
    how: [
      "Tell us your route or the hours you need.",
      "Receive confirmation and ride details.",
      "Meet your chauffeur and enjoy the journey.",
    ],
    vehicles: ["premium-sedan", "luxury-suv", "executive-sprinter"],
    airports: ["lax", "bur", "vny", "lgb"],
    faqs: [
      {
        question: "What is the difference between hourly and point-to-point?",
        answer:
          "Point-to-point is a single journey from A to B. Hourly keeps your chauffeur and vehicle with you for a set number of hours.",
      },
      {
        question: "Can I add stops along the way?",
        answer:
          "Yes. Share your stops when you request a quote and we will plan the route with you.",
      },
      {
        question: "Can I use this for special occasions?",
        answer:
          "Yes. See Events and Special Occasions for weddings, proms, concerts and more.",
      },
    ],
    seoTitle: "Private Chauffeur Service in California",
    seoDescription:
      "Luxury hourly and point-to-point private chauffeur service across California for any occasion. Book with Kirkland JP Services.",
  },
  {
    // OWNER_TO_CONFIRM: this whole service is [SUGGESTED]
    slug: "events-special-occasions",
    name: "Events and Special Occasions",
    icon: "party-popper",
    short: "Weddings, proms, nights out, concerts and more, as part of our Private Chauffeur service.",
    intro:
      "Make the journey part of the occasion. Arrive together, arrive on time and leave the driving to us.",
    heroObject: "events",
    suggested: true,
    whoFor: [
      "Wedding parties and guests",
      "Families and friends celebrating together",
      "Groups heading to concerts, games and nights out",
    ],
    included: [
      "Private chauffeur service for your occasion",
      "Vehicles sized to your group",
      "Planned pickups and drop-offs",
      "Instant confirmation",
    ],
    how: [
      "Tell us your date, group size and plans.",
      "Receive confirmation and ride details.",
      "Your chauffeur takes care of the route.",
    ],
    occasions: [
      "Weddings",
      "Proms",
      "Nights out",
      "Concerts",
      "Sports games",
      "Wine country trips",
    ],
    vehicles: ["executive-sprinter", "luxury-suv", "premium-sedan"],
    airports: ["lax", "bur", "sna", "psp"],
    faqs: [
      {
        question: "Is this a separate service?",
        answer:
          "It is an additional use of our Private Chauffeur service, planned around your occasion.",
      },
      {
        question: "Can you carry a large group?",
        answer: "The Executive Sprinter carries up to 12 passengers. The Luxury SUV carries up to 6.",
      },
      {
        question: "How far ahead should I book?",
        answer:
          "As early as you can, especially for busy dates. Request a quote with your date and plans.",
      },
    ],
    seoTitle: "Event and Special Occasion Chauffeur in California",
    seoDescription:
      "Chauffeur service for weddings, proms, nights out, concerts, sports games and wine country trips across California from Kirkland JP Services.",
  },
];

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);
