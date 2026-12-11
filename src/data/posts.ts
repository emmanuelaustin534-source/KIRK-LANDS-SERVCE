/**
 * Blog starter posts. All [SUGGESTED]. OWNER_TO_CONFIRM
 * They give general advice only: no statistics, prices, or airport rules are stated.
 * Switch the blog on or off with siteConfig.features.blog in site.ts.
 */

import type { AirportSlug } from "./airports";
import type { ServiceSlug } from "./services";

export interface PostSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date. Update when the client approves the post. */
  date: string;
  readingTime: string;
  category: string;
  intro: string;
  sections: readonly PostSection[];
  relatedService: ServiceSlug;
  relatedAirport?: AirportSlug;
}

// OWNER_TO_CONFIRM (all posts)
export const posts: readonly Post[] = [
  {
    slug: "how-early-should-you-book-an-airport-transfer",
    title: "How early should you book an airport transfer?",
    excerpt: "A simple guide to planning your ride so your trip starts calmly.",
    date: "2026-01-15",
    readingTime: "3 min read",
    category: "Airport transfers",
    intro:
      "The short answer: as soon as your flight is confirmed. Here is why booking early makes the whole trip easier.",
    sections: [
      {
        heading: "Book once your plans are set",
        paragraphs: [
          "Once you know your flight and your destination, book your transfer. It removes one decision from your list and gives you time to plan the rest.",
          "Busy dates and larger vehicles are worth booking even earlier, so the right vehicle is ready for you.",
        ],
      },
      {
        heading: "Share your flight details",
        paragraphs: [
          "Your flight number and arrival or departure time help us plan your pickup. If your plans change, contact us as soon as you can.",
        ],
      },
      {
        heading: "Choose the right vehicle",
        paragraphs: [
          "Count passengers and bags before you book. The Premium Sedan suits up to 3 passengers, the Luxury SUV up to 6 and the Executive Sprinter up to 12.",
        ],
      },
    ],
    relatedService: "airport-transfers",
  },
  {
    slug: "lax-pickup-tips",
    title: "LAX pickup tips",
    excerpt: "Practical, general advice for a smoother arrival at Los Angeles International.",
    date: "2026-02-05",
    readingTime: "3 min read",
    category: "Airports",
    intro:
      "LAX is large and busy. A little preparation helps you meet your chauffeur without stress.",
    sections: [
      {
        heading: "Keep your phone handy",
        paragraphs: [
          "After you land, check your messages. We send your chauffeur's details and pickup instructions so you know where to go.",
        ],
      },
      {
        heading: "Travel light where you can",
        paragraphs: [
          "Know how many bags you have and tell us about oversized items when you book. It helps us choose the right vehicle.",
        ],
      },
      {
        heading: "Allow time for the journey",
        paragraphs: [
          "Traffic around a major airport can vary. Plan a little extra time, especially for departures and important meetings.",
        ],
      },
    ],
    relatedService: "airport-transfers",
    relatedAirport: "lax",
  },
  {
    slug: "corporate-travel-made-simple",
    title: "Corporate travel made simple",
    excerpt: "How a reliable chauffeur service takes friction out of business travel.",
    date: "2026-02-26",
    readingTime: "3 min read",
    category: "Corporate travel",
    intro:
      "Business travel works best when the ground transport simply works. Here is how to keep it simple.",
    sections: [
      {
        heading: "One dependable partner",
        paragraphs: [
          "Using the same chauffeur service for each trip means fewer arrangements and a consistent experience for you and your guests.",
        ],
      },
      {
        heading: "Plan for the whole itinerary",
        paragraphs: [
          "Share your meetings, airports and timings in one request. We can plan pickups and drop-offs around your day.",
        ],
      },
      {
        heading: "Arrive composed",
        paragraphs: [
          "A quiet, comfortable cabin gives you time to prepare, make calls or simply reset before your next meeting.",
        ],
      },
    ],
    relatedService: "corporate-travel",
  },
  {
    slug: "planning-group-transport-for-events",
    title: "Planning group transport for events",
    excerpt: "A short checklist for moving a group to weddings, concerts and special days out.",
    date: "2026-03-19",
    readingTime: "4 min read",
    category: "Events",
    intro:
      "Moving a group is easier with one plan. Use this checklist to get your event transport right.",
    sections: [
      {
        heading: "Count your group",
        paragraphs: [
          "Know how many people are travelling and how much luggage or gear you will carry. This decides the vehicle.",
        ],
      },
      {
        heading: "Map the day",
        paragraphs: [
          "List pickup points, stops and the time you need to arrive. Share it when you request a quote.",
        ],
      },
      {
        heading: "Keep the group together",
        paragraphs: [
          "One larger vehicle, such as the Executive Sprinter, means one arrival and no one left behind.",
        ],
      },
    ],
    relatedService: "events-special-occasions",
  },
];

export const postBySlug = (slug: string): Post | undefined => posts.find((p) => p.slug === slug);
