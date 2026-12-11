import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { RelatedRow } from "@/components/ui/RelatedRow";

interface LegalPageProps {
  title: string;
  path: string;
  updated: string;
  children: ReactNode;
}

/** Shared layout for Privacy and Terms. Both are generic templates the client must review. */
export function LegalPage({ title, path, updated, children }: LegalPageProps) {
  return (
    <>
      <PageHero title={title} eyebrow="Legal" crumbs={[{ label: title, href: path }]} />
      <Section>
        <article className="mx-auto max-w-3xl space-y-6 text-lg text-ink-muted [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy-800 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {/* OWNER_TO_CONFIRM: generic template, to be reviewed by the client or their legal adviser */}
          <p className="rounded-2xl border border-pending/30 bg-pending-bg p-4 text-base font-medium text-pending">
            This is a general template. The business owner must review it, and ideally have it checked by a legal professional,
            before relying on it.
          </p>
          <p className="text-sm">Last updated: {updated}</p>
          {children}
        </article>
      </Section>
      <RelatedRow
        links={[
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms" },
          { label: "Contact", href: "/contact" },
          { label: "Home", href: "/" },
        ]}
      />
    </>
  );
}
