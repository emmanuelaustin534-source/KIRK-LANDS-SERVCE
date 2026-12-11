import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Luggage, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { BookButton, LinkButton } from "@/components/ui/Button";
import { CheckList } from "@/components/ui/CheckList";
import { Icon } from "@/components/ui/Icon";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { FleetViewer } from "@/components/three/scenes";
import { fleet, fleetBySlug } from "@/data/fleet";
import { serviceBySlug } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return fleet.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = fleetBySlug(slug);
  if (!vehicle) return {};
  return buildMetadata({
    title: `${vehicle.name} (${vehicle.model})`,
    description: vehicle.seoDescription,
    path: `/fleet/${vehicle.slug}`,
  });
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = fleetBySlug(slug);
  if (!vehicle) notFound();

  const suited = vehicle.services.map((s) => serviceBySlug(s)).filter((s) => s !== undefined);
  const others = fleet.filter((v) => v.slug !== vehicle.slug);

  return (
    <>
      <PageHero
        title={vehicle.name}
        eyebrow={vehicle.model}
        intro={vehicle.description}
        crumbs={[
          { label: "Fleet", href: "/fleet" },
          { label: vehicle.name, href: `/fleet/${vehicle.slug}` },
        ]}
        actions={
          <>
            <BookButton size="lg" />
            <LinkButton href="/book" variant="outline" size="lg">
              Booking details
            </LinkButton>
          </>
        }
      >
        <dl className="mt-8 flex gap-4">
          <div className="glass-dark flex items-center gap-3 rounded-2xl px-5 py-3">
            <Users className="size-5 text-accent" aria-hidden="true" />
            <div>
              <dt className="text-xs text-navy-100">Passengers</dt>
              <dd className="font-display text-2xl font-semibold text-white">{vehicle.passengers}</dd>
            </div>
          </div>
          <div className="glass-dark flex items-center gap-3 rounded-2xl px-5 py-3">
            <Luggage className="size-5 text-accent" aria-hidden="true" />
            <div>
              <dt className="text-xs text-navy-100">Luggage</dt>
              <dd className="font-display text-2xl font-semibold text-white">{vehicle.luggage}</dd>
            </div>
          </div>
        </dl>
      </PageHero>

      <Section dark className="pt-0 sm:pt-0 lg:pt-0">
        <FleetViewer initial={vehicle.slug} switcher={false} />
      </Section>

      <Section aria-labelledby="best-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="best-heading" eyebrow="Best for" title={`Who the ${vehicle.name} suits`} />
            <CheckList items={vehicle.bestFor} />
          </div>
          <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
            <h2 className="font-display text-2xl font-semibold text-navy-800">Features</h2>
            <CheckList items={vehicle.features} className="mt-5" />
          </div>
        </div>
      </Section>

      <Section white aria-labelledby="suited-heading">
        <SectionHeading id="suited-heading" eyebrow="Suited services" title="Where this vehicle shines" />
        <ul className="grid gap-4 md:grid-cols-3">
          {suited.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 hover:bg-blue-50"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={service.icon} className="size-6" />
                </span>
                <span className="mt-4 font-display text-xl font-semibold text-navy-800">{service.name}</span>
                <span className="mt-2 flex-1 text-sm text-ink-muted">{service.short}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <RelatedRow
        links={[
          ...others.map((v) => ({ label: v.name, href: `/fleet/${v.slug}`, hint: `Up to ${v.passengers} passengers` })),
          { label: "Book this vehicle", href: "/book" },
        ]}
      />
    </>
  );
}
