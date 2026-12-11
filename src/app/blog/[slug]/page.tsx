import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { BookButton } from "@/components/ui/Button";
import { RelatedRow } from "@/components/ui/RelatedRow";
import { airportBySlug } from "@/data/airports";
import { postBySlug, posts } from "@/data/posts";
import { serviceBySlug } from "@/data/services";
import { siteConfig } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return siteConfig.features.blog ? posts.map((post) => ({ slug: post.slug })) : [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return {};
  return buildMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  if (!siteConfig.features.blog) notFound();
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  const service = serviceBySlug(post.relatedService);
  const airport = post.relatedAirport ? airportBySlug(post.relatedAirport) : undefined;

  return (
    <>
      <PageHero
        title={post.title}
        eyebrow={post.category}
        intro={post.excerpt}
        crumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
        actions={<BookButton size="lg" />}
      />
      <Section>
        <article className="mx-auto max-w-3xl">
          <p className="text-sm text-ink-muted">
            {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })} &middot;{" "}
            {post.readingTime}
          </p>
          <p className="mt-6 text-xl text-navy-800">{post.intro}</p>
          {post.sections.map((section) => (
            <div key={section.heading} className="mt-10">
              <h2 className="text-2xl font-semibold text-navy-800">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-lg text-ink-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </article>
      </Section>
      <RelatedRow
        links={[
          ...(service ? [{ label: service.name, href: `/services/${service.slug}`, hint: "Related service" }] : []),
          ...(airport ? [{ label: `${airport.name} (${airport.code})`, href: `/airports/${airport.slug}`, hint: "Related airport" }] : []),
          { label: "All posts", href: "/blog" },
          { label: "Request a quote", href: "/book#quote" },
        ]}
      />
    </>
  );
}
