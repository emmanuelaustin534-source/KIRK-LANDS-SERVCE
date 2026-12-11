/** Testimonials from the client's current site. */

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  /** OWNER_TO_CONFIRM: titles are blank on the current site. Leave null until the client supplies them. */
  title: string | null;
  rating: 5;
}

export const testimonials: readonly Testimonial[] = [
  {
    id: "james-mitchell",
    name: "James Mitchell",
    quote: "Kirkland JP made my airport transfer seamless and luxurious.",
    title: null, // OWNER_TO_CONFIRM
    rating: 5,
  },
  {
    id: "sophia-carter",
    name: "Sophia Carter",
    quote: "Professional chauffeur, clean vehicle, excellent service.",
    title: null, // OWNER_TO_CONFIRM
    rating: 5,
  },
  {
    id: "robert-nguyen",
    name: "Robert Nguyen",
    quote: "Always on time for business travel.",
    title: null, // OWNER_TO_CONFIRM
    rating: 5,
  },
];
