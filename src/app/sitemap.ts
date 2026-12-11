import type { MetadataRoute } from "next";
import { airports } from "@/data/airports";
import { fleet } from "@/data/fleet";
import { posts } from "@/data/posts";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });

  const staticPaths = ["/services", "/fleet", "/airports", "/about", "/reviews", "/faq", "/contact", "/book"];

  return [
    entry("", 1),
    ...staticPaths.map((path) => entry(path, 0.8)),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.7)),
    ...fleet.map((v) => entry(`/fleet/${v.slug}`, 0.7)),
    ...airports.map((a) => entry(`/airports/${a.slug}`, 0.7)),
    ...(siteConfig.features.blog ? [entry("/blog", 0.5), ...posts.map((p) => entry(`/blog/${p.slug}`, 0.4))] : []),
    entry("/privacy", 0.2),
    entry("/terms", 0.2),
  ];
}
