import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { BookButton, CallButton } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { SplitText } from "@/components/ui/SplitText";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { Icon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { ServiceCard } from "@/components/ui/Cards";
import { HeroSceneClient, FleetViewer, CaliforniaMap } from "@/components/three/scenes";
import { Journey } from "@/components/sections/Journey";
import { QuickQuote } from "@/components/sections/QuickQuote";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { faqSchema } from "@/lib/schema";
import { faqsByIds, homeFaqIds } from "@/data/faqs";
import { fleet } from "@/data/fleet";
import { airports } from "@/data/airports";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "Luxury Chauffeur & Airport Transfers in California",
  description:
    "Luxury travel with comfort and class. Premium airport transfers and private chauffeur service across California with professional drivers and licensed vehicles.",
  path: "/",
});

export default function HomePage() {
  const homeFaqs = faqsByIds(homeFaqIds);
  const coreServices = services.filter((service) => !service.suggested);
  const eventsService = services.find((service) => service.suggested);

  return (
    <>
      {/* 1. Hero */}
      <section
        aria-labelledby="hero-heading"
        className="bg-night on-dark relative isolate flex items-end overflow-hidden pt-[17dvh] pb-10 sm:min-h-dvh sm:items-center sm:pt-28 sm:pb-16"
      >
        <HeroSceneClient />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-900/85 via-navy-900/40 to-transparent sm:via-navy-900/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-navy-900/30" />
        <div className="container-page relative z-10">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-accent uppercase">
              Chauffeur &amp; airport transfers across California
            </p>
            <SplitText
              as="h1"
              id="hero-heading"
              text="Luxury Travel with Comfort & Class"
              className="text-4xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl"
            />
            <p className="mt-5 max-w-xl text-base text-navy-100 sm:text-lg">
              Looking for reliable and elegant transportation across California? Kirkland JP
              Services provides premium airport transfers and private chauffeur service with
              professional drivers, luxury vehicles, and dependable service for every ride.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticWrap>
                <BookButton size="lg" />
              </MagneticWrap>
              <CallButton size="lg" />
            </div>
          </div>
          <div className="mt-10 max-w-5xl">
            <QuickQuote />
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <section aria-label="Why travellers trust us" className="border-b border-line bg-white">
        <div className="container-page">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 py-8 lg:grid-cols-4">
            {siteConfig.trustItems.map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-navy-800 sm:text-base">
                    {item.label}
                  </span>
                  <span className="hidden text-sm text-ink-muted sm:block">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. The Journey */}
      <Journey />

      {/* 4. Services */}
      <Section aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="Transport for every kind of trip"
          text="Airport transfers, corporate travel and private chauffeur service, delivered with calm, polish and punctuality."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {coreServices.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        {eventsService && (
          <Reveal>
            <p className="mt-8 text-center text-ink-muted">
              Planning something special?{" "}
              <Link
                href={`/services/${eventsService.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-blue-600 underline-offset-4 hover:underline"
              >
                Weddings, proms, concerts and more
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </p>
          </Reveal>
        )}
      </Section>

      {/* 5. Fleet showcase */}
      <Section dark aria-labelledby="fleet-heading">
        <SectionHeading
          dark
          id="fleet-heading"
          eyebrow="The fleet"
          title="Make Your Trip Your Way With Us"
          text="Licensed vehicles. Professional drivers. Premium service."
        />
        <FleetViewer />
        <p className="mt-10 text-center text-navy-100">
          <Counter to={fleet.length} className="font-display text-3xl font-semibold text-white" />{" "}
          vehicles to choose from.{" "}
          <Link href="/fleet" className="font-semibold text-white underline underline-offset-4">
            Explore the fleet
          </Link>
        </p>
      </Section>

      {/* 6. Airports with the 3D map */}
      <Section dark aria-labelledby="airports-heading">
        <SectionHeading
          dark
          id="airports-heading"
          eyebrow="Airports we serve"
          title="Statewide, from the first mile to the last"
          text="Reliable airport transportation to major California airports with punctual pickups and stress-free service."
        />
        <CaliforniaMap />
        <p className="mt-10 text-center text-navy-100">
          <Counter
            to={airports.length}
            className="font-display text-3xl font-semibold text-white"
          />{" "}
          major airports.{" "}
          <Link href="/airports" className="font-semibold text-white underline underline-offset-4">
            See every airport
          </Link>
        </p>
      </Section>

      {/* 7. Why choose us */}
      <Section aria-labelledby="why-heading">
        <SectionHeading
          id="why-heading"
          eyebrow="Why choose us"
          title="Calm, polished and on time"
          text="Every ride is planned around your comfort."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whyChoose.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-7 shadow-card">
                  <span className="flex size-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Icon name={item.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-ink-muted">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Testimonials */}
      <Section white aria-labelledby="reviews-heading">
        <SectionHeading
          id="reviews-heading"
          align="center"
          eyebrow="Reviews"
          title="Kind words from our passengers"
        />
        <TestimonialSlider />
        <p className="mt-8 text-center">
          <Link
            href="/reviews"
            className="font-semibold text-blue-600 underline-offset-4 hover:underline"
          >
            Read all reviews
          </Link>
        </p>
      </Section>

      {/* 9. FAQ preview */}
      <Section aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            id="faq-heading"
            align="center"
            eyebrow="FAQ"
            title="Good questions, clear answers"
          />
          <Accordion
            items={homeFaqs.map((faq) => ({
              id: faq.id,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
          <p className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1 font-semibold text-blue-600 underline-offset-4 hover:underline"
            >
              See all questions <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
        <JsonLd data={faqSchema(homeFaqs)} />
      </Section>

      <RelatedRow
        links={[
          { label: "Our services", href: "/services", hint: "Airport, corporate, chauffeur" },
          { label: "The fleet", href: "/fleet", hint: "Sedan, SUV, Sprinter" },
          { label: "Airports", href: "/airports", hint: "Seven California airports" },
          { label: "Request a quote", href: "/book#quote", hint: "Pricing on request" },
        ]}
      />
    </>
  );
}
