import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/Cards";
import { BookButton } from "@/components/ui/Button";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { ServiceObject } from "@/components/three/scenes";
import { services } from "@/data/services";

export const metadata = buildMetadata({
  title: "Chauffeur Services",
  description:
    "Airport transfers, corporate travel, private chauffeur service and special occasion transport across California from Kirkland JP Services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        eyebrow="Services"
        intro="Private transfers, business travel and chauffeur service for any occasion. Professional drivers and luxury vehicles, every ride."
        crumbs={[{ label: "Services", href: "/services" }]}
        actions={<BookButton size="lg" />}
        visual={<ServiceObject kind="chauffeur" />}
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 2) * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Section>
      <RelatedRow
        links={[
          { label: "The fleet", href: "/fleet", hint: "Choose your vehicle" },
          { label: "Airports", href: "/airports", hint: "Where we operate" },
          { label: "FAQ", href: "/faq", hint: "Quick answers" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
