import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { ContactForm } from "@/components/forms/ContactForm";
import { ServiceObject } from "@/components/three/scenes";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Have questions? Contact Kirkland JP Services for airport transfers, private travel and personalized transportation solutions across California.",
  path: "/contact",
});

const row = "flex items-start gap-4";
const icon = "flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Have questions? Get in touch!"
        eyebrow="Contact"
        intro="Professional chauffeur transportation across California with trusted airport routes statewide. Contact us for airport transfers, private travel, and personalized transportation solutions."
        crumbs={[{ label: "Contact", href: "/contact" }]}
        visual={<ServiceObject kind="particles" />}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <aside aria-label="Contact details" className="space-y-6 rounded-3xl border border-line bg-white p-7 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-navy-800">Contact details</h2>
            <ul className="space-y-5">
              <li className={row}>
                <span className={icon}>
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-ink-muted">Phone</span>
                  <a href={siteConfig.phoneHref} className="font-semibold text-navy-800 hover:text-blue-600">
                    {siteConfig.phoneDisplay}
                  </a>
                </span>
              </li>
              <li className={row}>
                <span className={icon}>
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-ink-muted">Email</span>
                  <a href={siteConfig.emailHref} className="font-semibold break-all text-navy-800 hover:text-blue-600">
                    {siteConfig.email}
                  </a>
                </span>
              </li>
              <li className={row}>
                <span className={icon}>
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-ink-muted">Service area</span>
                  <span className="font-semibold text-navy-800">{siteConfig.serviceAreaText}</span>
                </span>
              </li>
            </ul>
            <div className="flex gap-3 border-t border-line pt-6">
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kirkland JP Services on Facebook (opens in a new tab)"
                className="flex size-11 items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100"
              >
                <Facebook className="size-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kirkland JP Services on Instagram (opens in a new tab)"
                className="flex size-11 items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100"
              >
                <Instagram className="size-5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </Section>
      <RelatedRow
        links={[
          { label: "FAQ", href: "/faq" },
          { label: "Services", href: "/services" },
          { label: "Airports", href: "/airports" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
