"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { SceneHost, type SceneProps } from "@/components/three/SceneHost";
import { FleetPoster, HeroPoster, JourneyPoster, MapPoster, ObjectPoster } from "@/components/three/posters";
import type { FleetSceneExtra } from "@/components/three/FleetScene";
import type { MapSceneExtra } from "@/components/three/MapScene";
import type { ObjectKind, ObjectSceneExtra } from "@/components/three/ObjectScene";
import { Icon } from "@/components/ui/Icon";
import { BookButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { airports, type AirportSlug } from "@/data/airports";
import { fleet, fleetBySlug, type FleetSlug } from "@/data/fleet";

/*
  Every 3D scene is loaded with next/dynamic and ssr:false, inside this client component file,
  so no three.js code ever runs on the server and the code is split into lazy chunks.
*/
const HeroScene = dynamic<SceneProps>(() => import("@/components/three/HeroScene"), { ssr: false });
export const JourneyScene = dynamic<SceneProps>(() => import("@/components/three/JourneyScene"), { ssr: false });
const FleetScene = dynamic<SceneProps & FleetSceneExtra>(() => import("@/components/three/FleetScene"), { ssr: false });
const MapScene = dynamic<SceneProps & MapSceneExtra>(() => import("@/components/three/MapScene"), { ssr: false });
const ObjectScene = dynamic<SceneProps & ObjectSceneExtra>(() => import("@/components/three/ObjectScene"), { ssr: false });

export function HeroSceneClient() {
  return (
    <SceneHost
      scene={HeroScene}
      poster={<HeroPoster />}
      eager
      className="absolute inset-0"
      label="Animated 3D scene: a luxury sedan driving along a curved coastal highway at dusk, with blue light trails and a city skyline."
    />
  );
}

export function JourneyPosterBackdrop() {
  return <JourneyPoster />;
}

/* ------------------------------------------------------------------ */
/* Fleet viewer                                                        */
/* ------------------------------------------------------------------ */

interface FleetViewerProps {
  initial?: FleetSlug;
  /** Show the buttons that switch between the three vehicles. */
  switcher?: boolean;
  className?: string;
}

export function FleetViewer({ initial = "premium-sedan", switcher = true, className }: FleetViewerProps) {
  const [slug, setSlug] = useState<FleetSlug>(initial);
  const vehicle = fleetBySlug(slug) ?? fleet[0];

  return (
    <div className={cn("grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]", className)}>
      <div className="relative">
        <SceneHost
          scene={FleetScene}
          extra={{ slug: vehicle.slug }}
          poster={<FleetPoster shape={vehicle.shape} />}
          interactive
          className="aspect-[4/3] rounded-[2rem] border border-white/10 shadow-lift sm:aspect-[16/11]"
          label={`Interactive 3D model of the ${vehicle.name}, a ${vehicle.model}. Drag to rotate. Seats up to ${vehicle.passengers} passengers with ${vehicle.luggage} luggage.`}
        />
        <p className="mt-3 text-center text-xs text-navy-200">Drag to rotate</p>
      </div>

      <div>
        {switcher && (
          <div role="group" aria-label="Choose a vehicle" className="mb-6 flex flex-wrap gap-2">
            {fleet.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={item.slug === slug}
                onClick={() => setSlug(item.slug)}
                className={cn(
                  "rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
                  item.slug === slug ? "bg-white text-navy-800" : "border border-white/30 text-white hover:bg-white/10",
                )}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
        <h3 className="font-display text-3xl font-semibold text-white">{vehicle.name}</h3>
        <p className="mt-1 text-sm font-semibold tracking-[0.18em] text-accent uppercase">{vehicle.model}</p>
        <p className="mt-4 text-navy-100">{vehicle.tagline}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3">
          <div className="glass-dark rounded-2xl p-4">
            <dt className="flex items-center gap-2 text-sm text-navy-100">
              <Icon name="users" className="size-4 text-accent" /> Passengers
            </dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-white">{vehicle.passengers}</dd>
          </div>
          <div className="glass-dark rounded-2xl p-4">
            <dt className="flex items-center gap-2 text-sm text-navy-100">
              <Icon name="luggage" className="size-4 text-accent" /> Luggage
            </dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-white">{vehicle.luggage}</dd>
          </div>
        </dl>
        <div className="mt-7 flex flex-wrap gap-3">
          <BookButton />
          <Link
            href={`/fleet/${vehicle.slug}`}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 font-semibold text-white hover:bg-white/10"
          >
            View details <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* California map                                                      */
/* ------------------------------------------------------------------ */

export function CaliforniaMap({ className }: { className?: string }) {
  const router = useRouter();
  const onSelect = (slug: AirportSlug) => router.push(`/airports/${slug}`);

  return (
    <div className={className}>
      <SceneHost
        scene={MapScene}
        extra={{ onSelect }}
        poster={<MapPoster />}
        interactive
        className="aspect-[4/5] rounded-[2rem] border border-white/10 shadow-lift sm:aspect-[16/10]"
        label="Interactive 3D map of California with glowing pins at LAX, Van Nuys, John Wayne, Long Beach, Hollywood Burbank, San Diego and Palm Springs airports. The same airports are listed below the map."
      />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {airports.map((airport) => (
          <li key={airport.slug}>
            <Link
              href={`/airports/${airport.slug}`}
              className="group flex h-full items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 text-white hover:bg-white/10"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/30 text-accent">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold">{airport.code}</span>
                <span className="block text-xs text-navy-100">{airport.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small service-page objects and the contact particle field           */
/* ------------------------------------------------------------------ */

const objectLabels: Record<ObjectKind, string> = {
  airport: "Decorative 3D scene: an aeroplane circling above a line of runway lights.",
  corporate: "Decorative 3D scene: a rotating glass city skyline.",
  chauffeur: "Decorative 3D scene: a luxury car with a floating key above it.",
  events: "Decorative 3D scene: soft floating orbs of light.",
  particles: "Decorative 3D scene: a field of softly floating lights.",
};

export function ServiceObject({ kind, className }: { kind: ObjectKind; className?: string }) {
  return (
    <SceneHost
      scene={ObjectScene}
      extra={{ kind }}
      poster={<ObjectPoster kind={kind} />}
      className={cn("aspect-[4/3] w-full", className)}
      label={objectLabels[kind]}
    />
  );
}
