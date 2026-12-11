import { fleet, fleetBySlug } from "@/data/fleet";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Luxury fleet from Kirkland JP Services";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return fleet.map((vehicle) => ({ slug: vehicle.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = fleetBySlug(slug);
  return renderOg(
    vehicle ? vehicle.name : "Our Fleet",
    vehicle ? `${vehicle.model} · up to ${vehicle.passengers} passengers` : "Licensed vehicles. Professional drivers.",
  );
}
