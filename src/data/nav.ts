/** Navigation and footer link lists, built from the data files so every link has a real page. */

import { airports } from "./airports";
import { fleet } from "./fleet";
import { services } from "./services";
import { siteConfig } from "./site";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup extends NavLink {
  children: readonly NavLink[];
}

export type NavItem = NavLink | NavGroup;

export const isGroup = (item: NavItem): item is NavGroup => "children" in item;

export const mainNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  {
    label: "Fleet",
    href: "/fleet",
    children: fleet.map((v) => ({ label: v.name, href: `/fleet/${v.slug}` })),
  },
  {
    label: "Airports",
    href: "/airports",
    children: airports.map((a) => ({ label: `${a.name} (${a.code})`, href: `/airports/${a.slug}` })),
  },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const quickLinks: readonly NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "Airports", href: "/airports" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Book", href: "/book" },
  ...(siteConfig.features.blog ? [{ label: "Blog", href: "/blog" }] : []),
];

export const legalLinks: readonly NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
