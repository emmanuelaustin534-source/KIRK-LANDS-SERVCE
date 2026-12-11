import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading, Chip } from "@/components/ui/Section";
import { BookButton, LinkButton } from "@/components/ui/Button";
import { NumberedSteps } from "@/components/ui/CheckList";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { AirportCard, VehicleCard } from "@/components/ui/Cards";
import { airportBySlug, airports, pickupSteps } from "@/data/airports";
import { fleet } from "@/data/fleet";
import { services } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return airports.map((airport) => ({ slug: airport.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const airport = airportBySlug(slug);
  if (!airport) return {};
  return buildMetadata({ title: airport.seoTitle, description: airport.seoDescription, path: `/airports/${airport.slug}` });
}

export default async function AirportPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const airport = airportBySlug(slug);
  if (!airport) notFound();

  const neighbours = airport.neighbours.map((s) => airportBySlug(s)).filter((a) => a !== undefined);

  return (
    <>
      <PageHero
        title={`${airport.name} (${airport.code})`}
        eyebrow={airport.city}
        intro={airport.intro}
        crumbs={[
          { label: "Airports", href: "/airports" },
          { label: airport.code, href: `/airports/${airport.slug}` },
        ]}
        actions={
          <>
            <BookButton size="lg" />
            <LinkButton href="/book#quote" variant="outline" size="lg">
              Request a quote
            </LinkButton>
          </>
        }
      />

      <Section aria-labelledby="pickup-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="pickup-heading" eyebrow="Pickups" title={`How pickups work at ${airport.code}`} />
            <NumberedSteps items={pickupSteps} />
          </div>
          <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
            <h2 className="font-display text-2xl font-semibold text-navy-800">Popular destinations</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {airport.destinations.map((place) => (
                <li key={place}>
                  <Chip className="px-4 py-2 text-sm">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {place}
                  </Chip>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section white aria-labelledby="services-heading">
        <SectionHeading id="services-heading" eyebrow="Services" title={`Ways to travel from ${airport.code}`} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 hover:bg-blue-50">
                <span className="flex size-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={service.icon} className="size-5" />
                </span>
                <span className="mt-4 font-semibold text-navy-800">{service.name}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="vehicles-heading">
        <SectionHeading id="vehicles-heading" eyebrow="Vehicles" title="Choose your vehicle" />
        <div className="grid gap-6 md:grid-cols-3">
          {fleet.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      </Section>

      <Section white aria-labelledby="neighbours-heading">
        <SectionHeading id="neighbours-heading" eyebrow="Nearby" title="Neighbouring airports we also serve" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {neighbours.map((neighbour) => (
            <AirportCard key={neighbour.slug} airport={neighbour} />
          ))}
        </div>
      </Section>

      <Section aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="faq-heading" align="center" eyebrow="FAQ" title={`${airport.code} transfers: common questions`} />
          <Accordion items={airport.faqs.map((faq, i) => ({ id: `f${i}`, question: faq.question, answer: faq.answer }))} />
        </div>
      </Section>

      <JsonLd data={faqSchema(airport.faqs)} />
      <RelatedRow
        links={[
          { label: "All airports", href: "/airports" },
          { label: "All services", href: "/services" },
          { label: "The fleet", href: "/fleet" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
