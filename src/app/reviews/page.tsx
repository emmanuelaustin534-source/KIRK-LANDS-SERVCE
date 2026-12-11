import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Stars } from "@/components/ui/Stars";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton, LinkButton } from "@/components/ui/Button";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "Reviews",
  description: "Read what passengers say about Kirkland JP Services airport transfers and private chauffeur service in California.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        title="Kind words from our passengers"
        eyebrow="Reviews"
        intro="Professional chauffeurs, clean vehicles and punctual pickups."
        crumbs={[{ label: "Reviews", href: "/reviews" }]}
        actions={<BookButton size="lg" />}
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card">
                <Stars rating={item.rating} />
                <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-navy-800">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-navy-800">
                  {item.name}
                  {item.title && <span className="font-normal text-ink-muted">, {item.title}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-white p-8 text-center shadow-card sm:p-12">
          <h2 className="font-display text-3xl font-semibold text-navy-800">Travelled with us?</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-muted">
            We would love to hear how your ride went. Leave a note on Facebook or send us an email.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-blue-500 px-6 font-semibold text-white hover:bg-blue-600"
            >
              Review on Facebook<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <LinkButton href={siteConfig.emailHref} variant="outline-dark">
              Email your review
            </LinkButton>
          </div>
        </div>
      </Section>
      <RelatedRow
        links={[
          { label: "Services", href: "/services" },
          { label: "The fleet", href: "/fleet" },
          { label: "About us", href: "/about" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
