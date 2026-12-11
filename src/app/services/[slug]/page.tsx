import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading, Chip } from "@/components/ui/Section";
import { BookButton, LinkButton } from "@/components/ui/Button";
import { CheckList, NumberedSteps } from "@/components/ui/CheckList";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { VehicleCard } from "@/components/ui/Cards";
import { ServiceObject } from "@/components/three/scenes";
import { airportBySlug } from "@/data/airports";
import { fleetBySlug } from "@/data/fleet";
import { serviceBySlug, services } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return buildMetadata({ title: service.seoTitle, description: service.seoDescription, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const vehicles = service.vehicles.map((s) => fleetBySlug(s)).filter((v) => v !== undefined);
  const airports = service.airports.map((s) => airportBySlug(s)).filter((a) => a !== undefined);
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        title={service.name}
        eyebrow="Service"
        intro={service.intro}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
        actions={
          <>
            <BookButton size="lg" />
            <LinkButton href="/book#quote" variant="outline" size="lg">
              Request a quote
            </LinkButton>
          </>
        }
        visual={<ServiceObject kind={service.heroObject} />}
      />

      <Section aria-labelledby="who-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="who-heading" eyebrow="Who it is for" title="Made for the way you travel" text={service.short} />
            <CheckList items={service.whoFor} />
          </div>
          <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
            <h2 className="font-display text-2xl font-semibold text-navy-800">What is included</h2>
            <CheckList items={service.included} className="mt-5" />
            <p className="mt-6 text-sm text-ink-muted">Pricing is always provided as a quote.</p>
          </div>
        </div>
      </Section>

      {service.occasions && (
        <Section white aria-labelledby="occasions-heading">
          <SectionHeading
            id="occasions-heading"
            eyebrow="Occasions"
            title="Additional uses of our Private Chauffeur service"
            text="The same professional chauffeurs and luxury vehicles, planned around your event."
          />
          <ul className="flex flex-wrap gap-3">
            {service.occasions.map((occasion) => (
              <li key={occasion}>
                <Chip className="px-5 py-2.5 text-sm">{occasion}</Chip>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/services/private-chauffeur" className="inline-flex items-center gap-1 font-semibold text-blue-600 underline-offset-4 hover:underline">
              About Private Chauffeur <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </p>
        </Section>
      )}

      <Section dark aria-labelledby="how-heading">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading dark id="how-heading" eyebrow="How it works" title="Simple from start to finish" />
            <NumberedSteps dark items={service.how} />
          </div>
          <div className="glass-dark rounded-3xl p-8">
            <h3 className="font-display text-2xl font-semibold text-white">Ready when you are</h3>
            <p className="mt-3 text-navy-100">Book online and receive instant confirmation, or ask for a quote first.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton />
              <LinkButton href="/contact" variant="outline">
                Contact us
              </LinkButton>
            </div>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="vehicles-heading">
        <SectionHeading id="vehicles-heading" eyebrow="Best-fit vehicles" title="Choose your vehicle" />
        <div className="grid gap-6 md:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      </Section>

      <Section white aria-labelledby="airports-heading">
        <SectionHeading id="airports-heading" eyebrow="Airports" title="Most relevant airports" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {airports.map((airport) => (
            <li key={airport.slug}>
              <Link
                href={`/airports/${airport.slug}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 hover:bg-blue-50"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-navy-800">{airport.code}</span>
                  <span className="block text-sm text-ink-muted">{airport.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="faq-heading" align="center" eyebrow="FAQ" title={`${service.name}: common questions`} />
          <Accordion items={service.faqs.map((faq, i) => ({ id: `f${i}`, question: faq.question, answer: faq.answer }))} />
        </div>
      </Section>

      <JsonLd data={[serviceSchema(service), faqSchema(service.faqs)]} />
      <RelatedRow
        links={[
          ...otherServices.slice(0, 2).map((s) => ({ label: s.name, href: `/services/${s.slug}`, hint: "Service" })),
          { label: "The fleet", href: "/fleet", hint: "All vehicles" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
