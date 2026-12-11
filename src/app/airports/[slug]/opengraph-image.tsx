import { airportBySlug, airports } from "@/data/airports";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Airport chauffeur transfers from Kirkland JP Services";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return airports.map((airport) => ({ slug: airport.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const airport = airportBySlug(slug);
  return renderOg(airport ? `${airport.code} Airport Transfers` : "Airport Transfers", airport ? airport.name : "California");
}
