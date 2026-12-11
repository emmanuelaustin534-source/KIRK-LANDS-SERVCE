import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface MetaInput {
  title: string;
  description: string;
  /** Path starting with "/", used for the canonical URL. */
  path: string;
  /** Hide from search engines. */
  noIndex?: boolean;
}

/** One helper so every page gets title, description, canonical, Open Graph and Twitter tags. */
export function buildMetadata({ title, description, path, noIndex }: MetaInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const absoluteUrl = (path: string): string => `${siteConfig.url}${path}`;
