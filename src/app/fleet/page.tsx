import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { VehicleCard } from "@/components/ui/Cards";
import { BookButton } from "@/components/ui/Button";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { FleetViewer } from "@/components/three/scenes";
import { fleet } from "@/data/fleet";

export const metadata = buildMetadata({
  title: "Our Fleet",
  description:
    "Premium Sedan, Luxury SUV and Executive Sprinter. Licensed vehicles, professional drivers and premium service across California.",
  path: "/fleet",
});

export default function FleetPage() {
  return (
    <>
      <PageHero
        title="Make Your Trip Your Way With Us"
        eyebrow="Our fleet"
        intro="Licensed vehicles. Professional drivers. Premium service."
        crumbs={[{ label: "Fleet", href: "/fleet" }]}
        actions={<BookButton size="lg" />}
      />
      <Section dark className="pt-0 sm:pt-0 lg:pt-0">
        <FleetViewer />
      </Section>
      <Section aria-labelledby="all-vehicles">
        <SectionHeading id="all-vehicles" eyebrow="All vehicles" title="Find the right fit" />
        <div className="grid gap-6 md:grid-cols-3">
          {fleet.map((vehicle, index) => (
            <Reveal key={vehicle.slug} delay={index * 0.08}>
              <VehicleCard vehicle={vehicle} />
            </Reveal>
          ))}
        </div>
      </Section>
      <RelatedRow
        links={[
          { label: "Services", href: "/services" },
          { label: "Airports", href: "/airports" },
          { label: "Request a quote", href: "/book#quote" },
          { label: "FAQ", href: "/faq" },
        ]}
      />
    </>
  );
}
