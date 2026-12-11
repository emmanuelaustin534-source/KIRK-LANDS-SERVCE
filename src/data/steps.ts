/** How It Works. Wording comes from the client's current site. */

export interface Step {
  id: 1 | 2 | 3;
  icon: "calendar-check" | "badge-check" | "car";
  title: string;
  text: string;
  /** Short line shown on the back of the flip card. */
  detail: string;
}

export const steps: readonly Step[] = [
  {
    id: 1,
    icon: "calendar-check",
    title: "Book your transfer",
    text: "Choose pickup, drop-off, date, and vehicle.",
    detail: "Takes a minute. Choose your route, your date and the vehicle that suits your group.",
  },
  {
    id: 2,
    icon: "badge-check",
    title: "Confirm your details",
    text: "Review ride details and receive instant confirmation.",
    detail: "Check everything once. Your confirmation arrives straight away.",
  },
  {
    id: 3,
    icon: "car",
    title: "Meet your chauffeur",
    text: "Your driver arrives on time and ensures a smooth journey.",
    detail: "Sit back. Your chauffeur takes care of the rest, from pickup to drop-off.",
  },
];
