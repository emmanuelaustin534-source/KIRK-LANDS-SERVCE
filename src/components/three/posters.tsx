"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { californiaOutline } from "@/data/california";
import { airports } from "@/data/airports";
import type { Vehicle } from "@/data/fleet";
import type { ObjectKind } from "@/components/three/ObjectScene";

/**
 * Static-tier posters. These are pure SVG and CSS (no WebGL) and are used when WebGL is not
 * available, when the visitor prefers reduced motion or Save-Data, and as the backdrop while a
 * scene loads. Layers shift gently with the mouse for a parallax feel (mouse only).
 */

function PosterFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      el.style.setProperty("--px", String((event.clientX / window.innerWidth) * 2 - 1));
      el.style.setProperty("--py", String((event.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {children}
    </div>
  );
}

function Layer({ depth = 0, children }: { depth?: number; children: ReactNode }) {
  return (
    <div
      className="poster-layer absolute inset-[-3%]"
      style={{ transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth * 0.6}px), 0)` }}
    >
      {children}
    </div>
  );
}

const svgProps = { className: "h-full w-full", preserveAspectRatio: "xMidYMid slice", focusable: false } as const;

/** Simple flat illustration of a vehicle, used for the fleet fallback and cards. */
export function VehicleIllustration({ shape, className }: { shape: Vehicle["shape"]; className?: string }) {
  const body = shape === "sedan" ? "M30 120 Q40 92 90 88 L150 66 Q200 56 250 66 L300 88 Q352 94 362 120 L362 134 L30 134 Z" : shape === "suv" ? "M24 122 Q34 86 84 80 L122 48 Q200 38 290 48 L324 80 Q368 86 374 122 L374 138 L24 138 Z" : "M18 130 L18 56 Q18 40 38 40 L300 40 Q340 44 368 84 L384 112 L384 142 L18 142 Z";
  return (
    <svg viewBox="0 0 400 180" className={className ?? "h-full w-full"} role="presentation" focusable="false" aria-hidden="true">
      <defs>
        <linearGradient id={`veh-${shape}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d5a92" />
          <stop offset="1" stopColor="#0a2647" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="158" rx="170" ry="11" fill="#061a33" opacity="0.55" />
      <path d={body} fill={`url(#veh-${shape})`} stroke="#3385ff" strokeOpacity="0.5" />
      <path d={shape === "van" ? "M60 62 L300 62 Q330 64 352 92 L60 92 Z" : shape === "suv" ? "M118 60 Q200 52 286 60 L312 90 L100 90 Z" : "M138 76 Q200 66 262 76 L292 92 L112 92 Z"} fill="#071225" opacity="0.9" />
      <circle cx={shape === "van" ? 90 : 100} cy="142" r="23" fill="#0b0f17" />
      <circle cx={shape === "van" ? 90 : 100} cy="142" r="11" fill="#c7d2e3" />
      <circle cx={shape === "van" ? 320 : 300} cy="142" r="23" fill="#0b0f17" />
      <circle cx={shape === "van" ? 320 : 300} cy="142" r="11" fill="#c7d2e3" />
      <rect x="20" y="104" width="16" height="9" rx="3" fill="#ff7a00" />
      <rect x="366" y="104" width="14" height="8" rx="3" fill="#e6f0ff" />
    </svg>
  );
}

export function HeroPoster() {
  return (
    <PosterFrame>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #061a33 0%, #0b3a7a 55%, #c2562a 92%, #ff7a00 100%)" }} />
      <Layer depth={4}>
        <svg viewBox="0 0 1600 900" {...svgProps} aria-hidden="true">
          <g fill="#cfe0ff" opacity="0.8">
            {Array.from({ length: 36 }, (_, i) => (
              <circle key={i} cx={(i * 197) % 1600} cy={(i * 83) % 380} r={1 + (i % 3) * 0.6} />
            ))}
          </g>
          <circle cx="1000" cy="620" r="150" fill="#ff7a00" opacity="0.28" />
        </svg>
      </Layer>
      <Layer depth={9}>
        <svg viewBox="0 0 1600 900" {...svgProps} aria-hidden="true">
          <g fill="#0a2647" stroke="#2d5a92" strokeOpacity="0.5">
            {[0, 70, 150, 240, 320, 420, 520, 640, 740, 860, 960, 1080, 1190, 1300, 1420, 1520].map((x, i) => (
              <rect key={x} x={x} y={560 - ((i * 53) % 150) - 40} width={56 + (i % 3) * 14} height={340} />
            ))}
          </g>
        </svg>
      </Layer>
      <Layer depth={16}>
        <svg viewBox="0 0 1600 900" {...svgProps} aria-hidden="true">
          <path d="M-100 860 C 400 760, 800 700, 1700 560 L1700 900 L-100 900 Z" fill="#0f2744" />
          <path d="M-100 800 C 400 710, 800 650, 1700 520" fill="none" stroke="#3385ff" strokeWidth="5" strokeOpacity="0.9" />
          <path d="M-100 840 C 400 740, 800 690, 1700 560" fill="none" stroke="#ff7a00" strokeWidth="4" strokeOpacity="0.85" />
          <path d="M-100 770 C 400 690, 800 630, 1700 480" fill="none" stroke="#3385ff" strokeWidth="3" strokeOpacity="0.5" />
        </svg>
      </Layer>
      <Layer depth={24}>
        <svg viewBox="0 0 1600 900" {...svgProps} aria-hidden="true">
          <g transform="translate(900 470) scale(1.3)">
            <path d="M0 110 Q10 78 60 74 L110 52 Q170 42 220 52 L270 74 Q320 80 330 110 L330 124 L0 124 Z" fill="#12335f" stroke="#3385ff" strokeOpacity="0.5" />
            <path d="M100 66 Q170 56 236 66 L262 84 L84 84 Z" fill="#071225" />
            <rect x="-6" y="92" width="22" height="10" rx="4" fill="#ff7a00" />
            <circle cx="80" cy="126" r="20" fill="#0b0f17" />
            <circle cx="262" cy="126" r="20" fill="#0b0f17" />
          </g>
        </svg>
      </Layer>
    </PosterFrame>
  );
}

export function JourneyPoster() {
  return (
    <PosterFrame>
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #0a2647 0%, #0b3a7a 100%)" }} />
      <Layer depth={6}>
        <svg viewBox="0 0 1600 900" {...svgProps} aria-hidden="true">
          <path d="M120 760 C 420 700, 520 420, 800 450 S 1200 300, 1480 160" fill="none" stroke="#3385ff" strokeWidth="5" strokeDasharray="14 14" />
          {[[160, 750], [800, 450], [1440, 180]].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="34" fill="#0b5fff" opacity="0.35" />
              <circle cx={x} cy={y} r="14" fill="#ff7a00" />
            </g>
          ))}
        </svg>
      </Layer>
      <Layer depth={16}>
        <svg viewBox="0 0 1600 900" {...svgProps} aria-hidden="true">
          <g transform="translate(1000 180) rotate(-12)" fill="#e6f0ff">
            <rect x="0" y="0" width="150" height="16" rx="8" />
            <path d="M60 8 L20 -44 L40 -44 L96 8 Z M60 8 L20 60 L40 60 L96 8 Z" />
          </g>
        </svg>
      </Layer>
    </PosterFrame>
  );
}

export function FleetPoster({ shape }: { shape: Vehicle["shape"] }) {
  return (
    <PosterFrame>
      <div className="absolute inset-0" style={{ background: "radial-gradient(60% 60% at 50% 55%, #1a4278 0%, #0a2647 70%)" }} />
      <Layer depth={10}>
        <div className="flex h-full w-full items-center justify-center p-[8%]">
          <VehicleIllustration shape={shape} className="h-full w-full max-w-2xl" />
        </div>
      </Layer>
    </PosterFrame>
  );
}

const project = (lon: number, lat: number): [number, number] => [(lon + 124.6) * 62, (42.2 - lat) * 62];

export function MapPoster() {
  const outline = californiaOutline.map(([lon, lat]) => project(lon, lat).join(",")).join(" ");
  return (
    <PosterFrame>
      <div className="absolute inset-0" style={{ background: "radial-gradient(70% 70% at 50% 50%, #12335f 0%, #0a2647 80%)" }} />
      <Layer depth={8}>
        <svg viewBox="0 0 700 640" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <polygon points={outline} fill="#1a4278" stroke="#3385ff" strokeWidth="2" strokeLinejoin="round" />
          {airports.map((airport) => {
            const [x, y] = project(airport.lon, airport.lat);
            return (
              <g key={airport.slug}>
                <circle cx={x} cy={y} r="13" fill="#ff7a00" opacity="0.25" />
                <circle cx={x} cy={y} r="6" fill="#ff7a00" stroke="#0b5fff" strokeWidth="3" />
              </g>
            );
          })}
        </svg>
      </Layer>
    </PosterFrame>
  );
}

export function ObjectPoster({ kind }: { kind: ObjectKind }) {
  return (
    <PosterFrame>
      <Layer depth={8}>
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          {kind === "airport" && (
            <g>
              <g transform="translate(130 80) rotate(-14)" fill="#e6f0ff">
                <rect x="0" y="0" width="150" height="16" rx="8" />
                <path d="M60 8 L20 -44 L40 -44 L96 8 Z M60 8 L20 60 L40 60 L96 8 Z" />
              </g>
              {Array.from({ length: 7 }, (_, i) => (
                <g key={i} fill="#3385ff">
                  <circle cx={150 - i * 7} cy={180 + i * 16} r="4" />
                  <circle cx={250 + i * 7} cy={180 + i * 16} r="4" />
                </g>
              ))}
            </g>
          )}
          {kind === "corporate" && (
            <g fill="none" stroke="#3385ff" strokeWidth="2">
              {[[80, 90, 40, 150], [124, 50, 44, 190], [172, 110, 36, 130], [214, 70, 46, 170], [264, 120, 38, 120]].map(([x, y, w, h]) => (
                <rect key={x} x={x} y={y + 40} width={w} height={h} fill="#e6f0ff" fillOpacity="0.15" />
              ))}
            </g>
          )}
          {kind === "chauffeur" && (
            <g>
              <g transform="translate(100 150) scale(0.5)">
                <path d="M30 120 Q40 92 90 88 L150 66 Q200 56 250 66 L300 88 Q352 94 362 120 L362 134 L30 134 Z" fill="#1a4278" stroke="#3385ff" />
              </g>
              <g fill="none" stroke="#ff7a00" strokeWidth="6">
                <circle cx="200" cy="70" r="20" />
                <path d="M200 90 L200 140 M200 120 L214 120 M200 134 L212 134" />
              </g>
            </g>
          )}
          {kind === "events" && (
            <g>
              {[[90, 90, 26, "#ff7a00"], [200, 60, 18, "#3385ff"], [280, 130, 30, "#ff7a00"], [140, 190, 20, "#e6f0ff"], [250, 220, 16, "#3385ff"]].map(([x, y, r, c]) => (
                <circle key={String(x)} cx={Number(x)} cy={Number(y)} r={Number(r)} fill={String(c)} opacity="0.7" />
              ))}
            </g>
          )}
          {kind === "particles" && (
            <g fill="#3385ff">
              {Array.from({ length: 40 }, (_, i) => (
                <circle key={i} cx={(i * 97) % 400} cy={(i * 53) % 300} r={1.5 + (i % 3)} opacity={0.4 + (i % 4) * 0.15} />
              ))}
            </g>
          )}
        </svg>
      </Layer>
    </PosterFrame>
  );
}
