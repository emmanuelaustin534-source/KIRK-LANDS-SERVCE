import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Luggage, MapPin, Users } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";
import { Chip } from "@/components/ui/Section";
import { VehicleIllustration } from "@/components/three/posters";
import { publicFileExists } from "@/lib/images";
import type { Airport } from "@/data/airports";
import type { Service } from "@/data/services";
import type { Vehicle } from "@/data/fleet";

/** Shows the client's photo from /public/images/fleet when it exists, otherwise a clean illustration. */
export function VehicleVisual({ vehicle, priority = false }: { vehicle: Vehicle; priority?: boolean }) {
  const src = `/images/fleet/${vehicle.slug}.jpg`;
  if (publicFileExists(src)) {
    return (
      <Image
        src={src}
        alt={`${vehicle.name}: ${vehicle.model}`}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        priority={priority}
        className="object-cover"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(60%_60%_at_50%_55%,#1a4278,#0a2647)] p-6">
      <VehicleIllustration shape={vehicle.shape} className="h-full w-full" />
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <TiltCard className="h-full rounded-3xl">
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card transition-shadow hover:shadow-lift"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <Icon name={service.icon} className="size-7" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-navy-800">{service.name}</h3>
        <p className="mt-3 flex-1 text-ink-muted">{service.short}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
          Learn more
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </TiltCard>
  );
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <TiltCard className="h-full rounded-3xl">
      <Link
        href={`/fleet/${vehicle.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-shadow hover:shadow-lift"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <VehicleVisual vehicle={vehicle} />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl font-semibold text-navy-800">{vehicle.name}</h3>
          <p className="text-sm font-semibold text-blue-600">{vehicle.model}</p>
          <p className="mt-3 flex-1 text-ink-muted">{vehicle.tagline}</p>
          <div className="mt-5 flex items-center gap-4 text-sm text-navy-800">
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 text-blue-600" aria-hidden="true" />
              {vehicle.passengers} passengers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Luggage className="size-4 text-blue-600" aria-hidden="true" />
              {vehicle.luggage} luggage
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

export function AirportCard({ airport }: { airport: Airport }) {
  return (
    <TiltCard className="h-full rounded-3xl">
      <Link
        href={`/airports/${airport.slug}`}
        className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card transition-shadow hover:shadow-lift"
      >
        <div className="flex items-start justify-between gap-3">
          <Chip>{airport.code}</Chip>
          <MapPin className="size-5 text-blue-600" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-navy-800">{airport.name}</h3>
        <p className="mt-2 flex-1 text-sm text-ink-muted">{airport.city}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
          Airport transfers
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </TiltCard>
  );
}
