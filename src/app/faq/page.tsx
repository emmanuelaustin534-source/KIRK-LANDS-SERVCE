import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { BookButton } from "@/components/ui/Button";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { faqCategories, faqs } from "@/data/faqs";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about booking, airports, luggage, delays, changes, payment, child seats, corporate accounts and service area from Kirkland JP Services.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently asked questions"
        eyebrow="FAQ"
        intro="Clear answers to the questions we hear most. Cannot find yours? Get in touch."
        crumbs={[{ label: "FAQ", href: "/faq" }]}
        actions={<BookButton size="lg" />}
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-12">
          {faqCategories.map((category) => {
            const items = faqs.filter((faq) => faq.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category}>
                <h2 className="mb-4 text-2xl font-semibold text-navy-800">{category}</h2>
                <Accordion items={items.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))} />
              </div>
            );
          })}
        </div>
        <JsonLd data={faqSchema(faqs)} />
      </Section>
      <RelatedRow
        links={[
          { label: "Contact us", href: "/contact" },
          { label: "Services", href: "/services" },
          { label: "Airports", href: "/airports" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
