import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedLink {
  label: string;
  href: string;
  hint?: string;
}

/** A "Related" row of links shown above the closing call to action. */
export function RelatedRow({ title = "Related", links }: { title?: string; links: readonly RelatedLink[] }) {
  if (links.length === 0) return null;
  return (
    <section aria-label={title} className="bg-surface pt-4 pb-2">
      <div className="container-page">
        <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase">{title}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex h-full items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3.5 text-navy-800 hover:bg-blue-50"
                >
                  <span>
                    <span className="block text-sm font-semibold">{link.label}</span>
                    {link.hint && <span className="block text-xs text-ink-muted">{link.hint}</span>}
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-blue-600 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
