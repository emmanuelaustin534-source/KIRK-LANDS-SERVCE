import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { BookButton, CallButton } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { FlipCard } from "@/components/ui/FlipCard";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { steps } from "@/data/steps";

export const metadata = buildMetadata({
  title: "Book Your Ride",
  description:
    "Book your luxury chauffeur or airport transfer in minutes, or request a quote. Choose pickup, drop-off, date and vehicle and receive instant confirmation.",
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book your ride"
        eyebrow="Book"
        intro="Choose your pickup, drop-off, date and vehicle, and receive instant confirmation."
        crumbs={[{ label: "Book", href: "/book" }]}
      />

      <Section dark className="pt-0 sm:pt-0 lg:pt-0" aria-labelledby="steps-heading">
        <SectionHeading dark id="steps-heading" eyebrow="How it works" title="Three simple steps" />
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.id}>
              <FlipCard step={step} />
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <MagneticWrap>
            <BookButton size="lg" className="px-12">
              Book Now
            </BookButton>
          </MagneticWrap>
          <p className="text-sm text-navy-100">Opens our secure booking page in a new tab.</p>
        </div>
      </Section>

      <Section id="quote" aria-labelledby="quote-heading">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            id="quote-heading"
            eyebrow="Prefer a price first?"
            title="Request a quote"
            text="Tell us about your trip and we will reply with a quote. Pricing is always provided on request."
          />
          <QuoteForm />
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
            Rather talk it through? <CallButton variant="outline-dark" size="sm" />
          </p>
        </div>
      </Section>

      <RelatedRow
        links={[
          { label: "The fleet", href: "/fleet" },
          { label: "Services", href: "/services" },
          { label: "Airports", href: "/airports" },
          { label: "FAQ", href: "/faq" },
        ]}
      />
    </>
  );
}
