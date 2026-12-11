import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { AirportCard } from "@/components/ui/Cards";
import { BookButton } from "@/components/ui/Button";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { CaliforniaMap } from "@/components/three/scenes";
import { airports } from "@/data/airports";

export const metadata = buildMetadata({
  title: "California Airports We Serve",
  description:
    "Reliable airport transportation to LAX, Van Nuys, John Wayne, Long Beach, Hollywood Burbank, San Diego and Palm Springs with punctual pickups and stress-free service.",
  path: "/airports",
});

export default function AirportsPage() {
  return (
    <>
      <PageHero
        title="Airports We Serve"
        eyebrow="Airports"
        intro="Reliable airport transportation to major California airports with punctual pickups and stress-free service."
        crumbs={[{ label: "Airports", href: "/airports" }]}
        actions={<BookButton size="lg" />}
      />
      <Section dark className="pt-0 sm:pt-0 lg:pt-0">
        <CaliforniaMap />
      </Section>
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {airports.map((airport, index) => (
            <Reveal key={airport.slug} delay={(index % 3) * 0.08}>
              <AirportCard airport={airport} />
            </Reveal>
          ))}
        </div>
      </Section>
      <RelatedRow
        links={[
          { label: "Services", href: "/services" },
          { label: "The fleet", href: "/fleet" },
          { label: "FAQ", href: "/faq" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
