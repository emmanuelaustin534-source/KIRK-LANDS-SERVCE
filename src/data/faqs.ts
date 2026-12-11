/**
 * FAQ content. The client has not supplied answers, so every answer is a careful, general
 * [SUGGESTED] answer. OWNER_TO_CONFIRM before launch. No prices or policies are invented.
 */

export type FaqCategory =
  | "Booking"
  | "Airports"
  | "Luggage and passengers"
  | "Delays"
  | "Changes and cancellations"
  | "Payment"
  | "Child seats"
  | "Corporate accounts"
  | "Service area"
  | "Contact";

export interface Faq {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

// OWNER_TO_CONFIRM (all entries)
export const faqs: readonly Faq[] = [
  {
    id: "how-to-book",
    category: "Booking",
    question: "How do I book a ride?",
    answer:
      "Press Book Now and choose your pickup, drop-off, date and vehicle. You will receive instant confirmation. If you prefer, send us a quote request or call us and we will help.",
  },
  {
    id: "airports-served",
    category: "Airports",
    question: "Which airports do you serve?",
    answer:
      "We provide transfers to and from LAX, Van Nuys (VNY), John Wayne (SNA), Long Beach (LGB), Hollywood Burbank (BUR), San Diego International (SAN) and Palm Springs International (PSP).",
  },
  {
    id: "luggage-passengers",
    category: "Luggage and passengers",
    question: "How many passengers and bags can each vehicle take?",
    answer:
      "The Premium Sedan seats 3 passengers with 3 luggage. The Luxury SUV seats 6 with 6 luggage. The Executive Sprinter seats 12 with 12 luggage. Tell us about any oversized items when you book.",
  },
  {
    id: "flight-delays",
    category: "Delays",
    question: "What happens if my flight is delayed?",
    answer:
      "Please share your flight details when you book. We aim to keep your pickup aligned with your arrival. Contact us for the current waiting-time terms on your booking.",
  },
  {
    id: "changes-cancellations",
    category: "Changes and cancellations",
    question: "Can I change or cancel a booking?",
    answer:
      "Plans change, and we understand. Contact us as early as you can with your booking details and we will explain the options and any terms that apply.",
  },
  {
    id: "payment",
    category: "Payment",
    question: "How do I pay?",
    answer:
      "Pricing is provided as a quote based on your route, date and vehicle. Payment details are shown during booking. Contact us if you have questions about payment methods.",
  },
  {
    id: "child-seats",
    category: "Child seats",
    question: "Can you provide child seats?",
    answer:
      "Child seats can be requested when you book. Tell us the age and number of children so we can arrange a suitable seat, subject to availability.",
  },
  {
    id: "corporate-accounts",
    category: "Corporate accounts",
    question: "Do you work with businesses and corporate accounts?",
    answer:
      "Yes. We provide professional transportation for executives and business clients. Contact us to talk about regular travel and how we can support your team.",
  },
  {
    id: "service-area",
    category: "Service area",
    question: "Where do you operate?",
    answer:
      "We serve all of California with routes to and from major airports statewide. If your trip is outside the airports listed, ask us and we will confirm.",
  },
  {
    id: "contact",
    category: "Contact",
    question: "How can I reach you?",
    answer:
      "Call (818) 212-1071, email kirklandjpservices@gmail.com, or use the contact form. We will reply as soon as we can.",
  },
];

export const faqCategories: readonly FaqCategory[] = [
  "Booking",
  "Airports",
  "Luggage and passengers",
  "Delays",
  "Changes and cancellations",
  "Payment",
  "Child seats",
  "Corporate accounts",
  "Service area",
  "Contact",
];

/** The four questions shown on the home page. */
export const homeFaqIds: readonly string[] = [
  "how-to-book",
  "airports-served",
  "luggage-passengers",
  "flight-delays",
];

export const faqsByIds = (ids: readonly string[]): Faq[] =>
  ids.map((id) => faqs.find((f) => f.id === id)).filter((f): f is Faq => Boolean(f));
