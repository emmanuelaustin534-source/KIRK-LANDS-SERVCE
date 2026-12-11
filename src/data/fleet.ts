/**
 * Fleet data. Passengers, luggage, model names and short descriptions come from the client.
 * Features and "best for" lists are [SUGGESTED]. OWNER_TO_CONFIRM
 * To add a vehicle: add an entry here, add its slug to FleetSlug, and add a matching
 * procedural shape key (or a GLB file) in src/components/three/vehicles.
 */

import type { ServiceSlug } from "./services";

export type FleetSlug = "premium-sedan" | "luxury-suv" | "executive-sprinter";

export interface Vehicle {
  slug: FleetSlug;
  name: string;
  model: string;
  tagline: string;
  description: string;
  passengers: number;
  luggage: number;
  /** Optional real model in public/models. Falls back to the procedural model if missing. */
  glb: "e-class.glb" | "suv.glb" | "sprinter.glb";
  /** Procedural body shape. */
  shape: "sedan" | "suv" | "van";
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  bestFor: readonly string[];
  /** [SUGGESTED] OWNER_TO_CONFIRM */
  features: readonly string[];
  /** Services this vehicle suits. */
  services: readonly ServiceSlug[];
  seoDescription: string;
}

export const fleet: readonly Vehicle[] = [
  {
    slug: "premium-sedan",
    name: "Premium Sedan",
    model: "Mercedes E-Class",
    tagline: "Elegant, premium comfort for business travel.",
    description:
      "The Mercedes E-Class is our choice for executives and solo travellers. Quiet, refined and comfortable from pickup to drop-off.",
    passengers: 3,
    luggage: 3,
    glb: "e-class.glb",
    shape: "sedan",
    // OWNER_TO_CONFIRM
    bestFor: ["Business travel", "Solo travellers and couples", "Airport transfers"],
    // OWNER_TO_CONFIRM
    features: [
      "Leather-style seating",
      "Climate control",
      "Quiet, smooth cabin",
      "Space for carry-on and checked bags",
    ],
    services: ["airport-transfers", "corporate-travel", "private-chauffeur"],
    seoDescription:
      "Mercedes E-Class chauffeur service in California. Seats up to 3 passengers with 3 luggage. Request a quote from Kirkland JP Services.",
  },
  {
    slug: "luxury-suv",
    name: "Luxury SUV",
    model: "Luxury SUV",
    tagline: "Spacious and comfortable for families or groups.",
    description:
      "Room to stretch out. Our luxury SUV suits families and small groups who want space for people and bags.",
    passengers: 6,
    luggage: 6,
    glb: "suv.glb",
    shape: "suv",
    // OWNER_TO_CONFIRM
    bestFor: ["Families", "Small groups", "Airport transfers with extra luggage"],
    // OWNER_TO_CONFIRM
    features: [
      "Generous cabin space",
      "Large luggage area",
      "Comfortable, elevated seating",
      "Child seats on request",
    ],
    services: ["airport-transfers", "private-chauffeur", "events-special-occasions"],
    seoDescription:
      "Luxury SUV chauffeur service in California. Seats up to 6 passengers with 6 luggage. Request a quote from Kirkland JP Services.",
  },
  {
    slug: "executive-sprinter",
    name: "Executive Sprinter",
    model: "Mercedes Sprinter",
    tagline: "Perfect for larger groups and events.",
    description:
      "The Mercedes Sprinter keeps a larger group together. A single vehicle for teams, wedding parties and special days out.",
    passengers: 12,
    luggage: 12,
    glb: "sprinter.glb",
    shape: "van",
    // OWNER_TO_CONFIRM
    bestFor: ["Larger groups", "Corporate teams", "Events and special occasions"],
    // OWNER_TO_CONFIRM
    features: [
      "Room for up to 12 passengers",
      "Space for group luggage",
      "One vehicle, one arrival",
      "Comfortable seating for longer trips",
    ],
    services: ["corporate-travel", "events-special-occasions", "airport-transfers"],
    seoDescription:
      "Mercedes Sprinter group transportation in California. Seats up to 12 passengers with 12 luggage. Request a quote from Kirkland JP Services.",
  },
];

export const fleetBySlug = (slug: string): Vehicle | undefined => fleet.find((v) => v.slug === slug);
