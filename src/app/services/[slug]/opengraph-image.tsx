import { serviceBySlug, services } from "@/data/services";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Chauffeur services from Kirkland JP Services";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  return renderOg(service ? service.name : "Chauffeur Services", service ? service.short : "California");
}
