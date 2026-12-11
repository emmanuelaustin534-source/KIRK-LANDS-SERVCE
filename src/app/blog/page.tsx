import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Chip } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { posts } from "@/data/posts";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "Travel Notes and Tips",
  description: "Practical advice on airport transfers, corporate travel and group transport from Kirkland JP Services.",
  path: "/blog",
});

export default function BlogPage() {
  if (!siteConfig.features.blog) notFound();
  return (
    <>
      <PageHero
        title="Travel notes and tips"
        eyebrow="Blog"
        intro="Short, practical guides for calmer travel across California."
        crumbs={[{ label: "Blog", href: "/blog" }]}
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 2) * 0.08} className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card transition-shadow hover:shadow-lift"
              >
                <div className="flex items-center gap-3 text-sm text-ink-muted">
                  <Chip>{post.category}</Chip>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold text-navy-800">{post.title}</h2>
                <p className="mt-3 flex-1 text-ink-muted">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                  Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <RelatedRow
        links={[
          { label: "Services", href: "/services" },
          { label: "Airports", href: "/airports" },
          { label: "FAQ", href: "/faq" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
