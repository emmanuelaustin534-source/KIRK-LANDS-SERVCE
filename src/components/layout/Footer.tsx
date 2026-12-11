import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { airports } from "@/data/airports";
import { fleet } from "@/data/fleet";
import { legalLinks, quickLinks } from "@/data/nav";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-blue-200 uppercase">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

const linkClass = "rounded text-navy-100 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night on-dark relative pt-16 pb-10 lg:pb-10">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm text-navy-100">{siteConfig.description}</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white hover:underline"
                >
                  <Phone className="size-4 text-accent" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="inline-flex items-center gap-2.5 text-white hover:underline"
                >
                  <Mail className="size-4 text-accent" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-navy-100">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {siteConfig.serviceAreaText}
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kirkland JP Services on Facebook (opens in a new tab)"
                className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
              >
                <Facebook className="size-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kirkland JP Services on Instagram (opens in a new tab)"
                className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
              >
                <Instagram className="size-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <FooterColumn title="Quick links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Services">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={linkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Fleet">
              {fleet.map((vehicle) => (
                <li key={vehicle.slug}>
                  <Link href={`/fleet/${vehicle.slug}`} className={linkClass}>
                    {vehicle.name}
                  </Link>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Airports we serve">
              {airports.map((airport) => (
                <li key={airport.slug}>
                  <Link href={`/airports/${airport.slug}`} className={linkClass}>
                    {airport.name} ({airport.code})
                  </Link>
                </li>
              ))}
            </FooterColumn>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-navy-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
