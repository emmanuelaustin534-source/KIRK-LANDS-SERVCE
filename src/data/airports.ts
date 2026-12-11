/**
 * Airports. Names and codes come from the client.
 * Intros, pickup notes, popular destinations and neighbours are [SUGGESTED]. OWNER_TO_CONFIRM
 * No terminal rules or fees are stated on purpose.
 *
 * To add an airport: add its slug to AirportSlug, add an entry below, then add its
 * longitude and latitude (used by the 3D map).
 */

export type AirportSlug = "lax" | "vny" | "sna" | "lgb" | "bur" | "san" | "psp";

export interface Airport {
  slug: AirportSlug;
  code: string;
  name: string;
  city: string;
  /** Map position, degrees. */
  lon: number;
  lat: number;
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  intro: string;
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  destinations: readonly string[];
  /** Nearby airports we also serve. [SUGGESTED] OWNER_TO_CONFIRM */
  neighbours: readonly AirportSlug[];
  seoTitle: string;
  seoDescription: string;
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  faqs: readonly { question: string; answer: string }[];
}

/** Generic, safe pickup guidance used on every airport page. [SUGGESTED] OWNER_TO_CONFIRM */
export const pickupSteps: readonly string[] = [
  "Share your flight details when you book.",
  "Your chauffeur is assigned and your confirmation is sent.",
  "On the day, we send pickup instructions for your airport.",
  "Meet your chauffeur and travel straight to your destination.",
];

const makeFaqs = (name: string, code: string) =>
  [
    {
      question: `Do you offer pickups from ${name}?`,
      answer: `Yes. We provide private transfers to and from ${name} (${code}).`,
    },
    {
      question: `What should I share when booking a ${code} transfer?`,
      answer:
        "Your flight number, arrival or departure time, passenger count and luggage. This helps us plan the right vehicle and timing.",
    },
    {
      question: "How do I get a price?",
      answer: "Pricing is provided as a quote. Use the quote form or call us.",
    },
  ] as const;

export const airports: readonly Airport[] = [
  {
    slug: "lax",
    code: "LAX",
    name: "Los Angeles International Airport",
    city: "Los Angeles",
    lon: -118.4085,
    lat: 33.9416,
    intro:
      "California's busiest gateway deserves a calm arrival. Your chauffeur keeps the transfer simple, from landing to your front door.",
    destinations: ["Santa Monica", "Beverly Hills", "Hollywood", "Downtown Los Angeles", "Long Beach"],
    neighbours: ["lgb", "vny", "bur", "sna"],
    seoTitle: "LAX Airport Chauffeur and Transfers",
    seoDescription:
      "Private chauffeur transfers to and from Los Angeles International Airport (LAX). Professional drivers and luxury vehicles from Kirkland JP Services.",
    faqs: makeFaqs("Los Angeles International Airport", "LAX"),
  },
  {
    slug: "vny",
    code: "VNY",
    name: "Van Nuys Airport",
    city: "Van Nuys",
    lon: -118.49,
    lat: 34.2098,
    intro:
      "Private aviation calls for private ground transport. We keep arrivals and departures quiet, punctual and discreet.",
    destinations: ["Beverly Hills", "Century City", "Hollywood", "Calabasas", "Santa Monica"],
    neighbours: ["bur", "lax", "lgb"],
    seoTitle: "Van Nuys Airport (VNY) Chauffeur Service",
    seoDescription:
      "Private chauffeur transfers to and from Van Nuys Airport (VNY). Discreet, punctual service in luxury vehicles from Kirkland JP Services.",
    faqs: makeFaqs("Van Nuys Airport", "VNY"),
  },
  {
    slug: "sna",
    code: "SNA",
    name: "John Wayne Airport",
    city: "Orange County",
    lon: -117.8682,
    lat: 33.6757,
    intro:
      "A smooth connection to Orange County and beyond. Arrive relaxed and let your chauffeur handle the route.",
    destinations: ["Newport Beach", "Irvine", "Laguna Beach", "Anaheim", "Costa Mesa"],
    neighbours: ["lgb", "lax", "san"],
    seoTitle: "John Wayne Airport (SNA) Chauffeur Service",
    seoDescription:
      "Private chauffeur transfers to and from John Wayne Airport (SNA) in Orange County. Luxury vehicles and professional drivers from Kirkland JP Services.",
    faqs: makeFaqs("John Wayne Airport", "SNA"),
  },
  {
    slug: "lgb",
    code: "LGB",
    name: "Long Beach Airport",
    city: "Long Beach",
    lon: -118.1516,
    lat: 33.8177,
    intro:
      "A relaxed airport with a refined ride to match. Simple pickups and dependable service.",
    destinations: ["Downtown Long Beach", "Seal Beach", "Huntington Beach", "Torrance", "Downtown Los Angeles"],
    neighbours: ["lax", "sna", "bur"],
    seoTitle: "Long Beach Airport (LGB) Chauffeur Service",
    seoDescription:
      "Private chauffeur transfers to and from Long Beach Airport (LGB). Punctual pickups and luxury vehicles from Kirkland JP Services.",
    faqs: makeFaqs("Long Beach Airport", "LGB"),
  },
  {
    slug: "bur",
    code: "BUR",
    name: "Hollywood Burbank Airport",
    city: "Burbank",
    lon: -118.3585,
    lat: 34.2007,
    intro:
      "Close to the studios and the city. Your chauffeur gets you where you are going without the fuss.",
    destinations: ["Hollywood", "Glendale", "Pasadena", "Downtown Los Angeles", "Studio City"],
    neighbours: ["vny", "lax", "lgb"],
    seoTitle: "Hollywood Burbank Airport (BUR) Chauffeur Service",
    seoDescription:
      "Private chauffeur transfers to and from Hollywood Burbank Airport (BUR). Professional drivers and luxury vehicles from Kirkland JP Services.",
    faqs: makeFaqs("Hollywood Burbank Airport", "BUR"),
  },
  {
    slug: "san",
    code: "SAN",
    name: "San Diego International Airport",
    city: "San Diego",
    lon: -117.1933,
    lat: 32.7338,
    intro:
      "Step off the plane and into a calm, comfortable ride across San Diego and the surrounding coast.",
    destinations: ["Downtown San Diego", "La Jolla", "Coronado", "Carlsbad", "Del Mar"],
    neighbours: ["sna", "psp"],
    seoTitle: "San Diego International Airport (SAN) Chauffeur Service",
    seoDescription:
      "Private chauffeur transfers to and from San Diego International Airport (SAN). Luxury vehicles and professional drivers from Kirkland JP Services.",
    faqs: makeFaqs("San Diego International Airport", "SAN"),
  },
  {
    slug: "psp",
    code: "PSP",
    name: "Palm Springs International Airport",
    city: "Palm Springs",
    lon: -116.5067,
    lat: 33.8303,
    intro:
      "The desert is a short drive away. Travel to Palm Springs and the Coachella Valley in comfort.",
    destinations: ["Palm Springs", "Palm Desert", "Rancho Mirage", "Indian Wells", "La Quinta"],
    neighbours: ["san", "sna"],
    seoTitle: "Palm Springs International Airport (PSP) Chauffeur Service",
    seoDescription:
      "Private chauffeur transfers to and from Palm Springs International Airport (PSP). Luxury vehicles and professional drivers from Kirkland JP Services.",
    faqs: makeFaqs("Palm Springs International Airport", "PSP"),
  },
];

export const airportBySlug = (slug: string): Airport | undefined =>
  airports.find((a) => a.slug === slug);
