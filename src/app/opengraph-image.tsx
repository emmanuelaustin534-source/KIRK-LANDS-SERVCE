import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { siteConfig } from "@/data/site";

export const alt = "Kirkland JP Services: luxury chauffeur and airport transfers in California";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg("Luxury Travel with Comfort & Class", siteConfig.serviceAreaText);
}
