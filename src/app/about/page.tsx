import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { BookButton } from "@/components/ui/Button";
import { NumberedSteps } from "@/components/ui/CheckList";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { steps } from "@/data/steps";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Kirkland JP Services provides premium airport transfers and private chauffeur service across California. Punctual, polished and professional.",
  path: "/about",
});

// OWNER_TO_CONFIRM: mission and promise wording is [SUGGESTED]
const promise = [
  { icon: "clock", title: "Punctual", text: "Your chauffeur arrives on time, every time we plan a pickup." },
  { icon: "sparkles", title: "Polished", text: "Clean vehicles, calm drivers and attention to the small things." },
  { icon: "user-round-check", title: "Professional", text: "Courteous, experienced chauffeurs who put your comfort first." },
] as const;

// OWNER_TO_CONFIRM: [SUGGESTED]
const onTheDay = [
  "You receive your confirmation and ride details.",
  "Your chauffeur arrives at the agreed time.",
  "Your luggage is loaded and you settle in.",
  "You arrive relaxed at your destination.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Calm, polished and on time"
        eyebrow="About us"
        intro="Kirkland JP Services provides premium airport transfers and private chauffeur service across California, with professional drivers, luxury vehicles and dependable service for every ride."
        crumbs={[{ label: "About", href: "/about" }]}
        actions={<BookButton size="lg" />}
      />

      <Section aria-labelledby="mission-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="mission-heading" eyebrow="Our mission" title="Make every journey feel effortless" />
            <p className="text-lg text-ink-muted">
              {/* OWNER_TO_CONFIRM */}
              We want every passenger to feel looked after from the first message to the final mile. Reliable timing,
              clean vehicles and courteous chauffeurs make that possible.
            </p>
          </div>
          <div className="rounded-3xl border-2 border-dashed border-line-strong bg-white p-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-pending uppercase">Placeholder: replace before launch</p>
            <p className="mt-3 text-ink-muted">{siteConfig.about.founderPlaceholder}</p>
            <p className="mt-2 text-ink-muted">{siteConfig.about.teamPlaceholder}</p>
          </div>
        </div>
      </Section>

      <Section white aria-labelledby="promise-heading">
        <SectionHeading id="promise-heading" eyebrow="Our promise" title="Punctual. Polished. Professional." />
        <ul className="grid gap-6 md:grid-cols-3">
          {promise.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-surface p-7">
                  <span className="flex size-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Icon name={item.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">{item.title}</h3>
                  <p className="mt-2 text-ink-muted">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section dark aria-labelledby="day-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading dark id="day-heading" eyebrow="On the day" title="What to expect" />
            <NumberedSteps dark items={onTheDay} />
          </div>
          <div className="glass-dark rounded-3xl p-8">
            <h3 className="font-display text-2xl font-semibold text-white">How booking works</h3>
            <ol className="mt-5 space-y-4">
              {steps.map((step) => (
                <li key={step.id}>
                  <p className="font-semibold text-white">
                    {step.id}. {step.title}
                  </p>
                  <p className="text-navy-100">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="area-heading">
        <SectionHeading id="area-heading" eyebrow="Service area" title="All of California" text={siteConfig.serviceAreaText} />
      </Section>

      <RelatedRow
        links={[
          { label: "Services", href: "/services" },
          { label: "The fleet", href: "/fleet" },
          { label: "Reviews", href: "/reviews" },
          { label: "Contact", href: "/contact" },
        ]}
      />
    </>
  );
}
