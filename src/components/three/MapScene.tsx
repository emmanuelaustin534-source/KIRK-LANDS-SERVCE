"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  EdgesGeometry,
  ExtrudeGeometry,
  Mesh,
  QuadraticBezierCurve3,
  Shape,
  ShaderMaterial,
  TubeGeometry,
  Vector3,
} from "three";
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import type { SceneProps } from "@/components/three/SceneHost";
import { useDisposeOnUnmount } from "@/components/three/scenery";
import { useBrandColors } from "@/lib/brandColors";
import { airports, type Airport, type AirportSlug } from "@/data/airports";
import { californiaOutline } from "@/data/california";

export interface MapSceneExtra {
  /** Called when a pin is clicked or tapped. The page does the navigation. */
  onSelect: (slug: AirportSlug) => void;
}

/** Degrees to scene units. Longitude is squeezed by cos(latitude). */
const SCALE = 2;
const LON0 = -119.3;
const LAT0 = 34.3;
const project = (lon: number, lat: number): [number, number] => [(lon - LON0) * 0.83 * SCALE, (lat - LAT0) * SCALE];

const SLAB = 0.16;

/** Airport pairs joined by animated arcs. */
const ROUTES: [AirportSlug, AirportSlug][] = [
  ["lax", "vny"],
  ["vny", "bur"],
  ["lax", "lgb"],
  ["lgb", "sna"],
  ["sna", "san"],
  ["lax", "psp"],
  ["san", "psp"],
];

const dashVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const dashFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float d = fract(vUv.x * 7.0 - uTime * 0.7);
    float a = smoothstep(0.0, 0.25, d) * (1.0 - smoothstep(0.5, 0.85, d));
    gl_FragColor = vec4(uColor, a * 0.95 + 0.12);
  }
`;

function Silhouette() {
  const colors = useBrandColors();
  const { solid, edges } = useMemo(() => {
    const shape = new Shape();
    californiaOutline.forEach(([lon, lat], i) => {
      const [x, y] = project(lon, lat);
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.closePath();
    const geometry = new ExtrudeGeometry(shape, { depth: SLAB, bevelEnabled: false });
    return { solid: geometry, edges: new EdgesGeometry(geometry, 25) };
  }, []);
  useDisposeOnUnmount(solid, edges);

  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <mesh geometry={solid}>
        <meshStandardMaterial color={colors.navyMid} flatShading roughness={0.7} metalness={0.2} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </lineSegments>
    </group>
  );
}

function Arcs() {
  const colors = useBrandColors();
  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uColor: { value: new Color(colors.blueGlow) } },
        vertexShader: dashVertex,
        fragmentShader: dashFragment,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        side: DoubleSide,
      }),
    [colors],
  );
  const tubes = useMemo(
    () =>
      ROUTES.map(([from, to]) => {
        const a = airports.find((item) => item.slug === from);
        const b = airports.find((item) => item.slug === to);
        if (!a || !b) return null;
        const [ax, ay] = project(a.lon, a.lat);
        const [bx, by] = project(b.lon, b.lat);
        const start = new Vector3(ax, SLAB + 0.08, -ay);
        const end = new Vector3(bx, SLAB + 0.08, -by);
        const lift = Math.max(0.3, start.distanceTo(end) * 0.4);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        mid.y += lift;
        return new TubeGeometry(new QuadraticBezierCurve3(start, mid, end), 56, 0.014, 6, false);
      }).filter((tube): tube is TubeGeometry => tube !== null),
    [],
  );
  useDisposeOnUnmount(material, ...tubes);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <group>
      {tubes.map((tube, i) => (
        <mesh key={i} geometry={tube} material={material} />
      ))}
    </group>
  );
}

interface PinProps {
  airport: Airport;
  hovered: boolean;
  onHover: (slug: AirportSlug | null) => void;
  onSelect: (slug: AirportSlug) => void;
}

function Pin({ airport, hovered, onHover, onSelect }: PinProps) {
  const colors = useBrandColors();
  const ring = useRef<Mesh>(null);
  const [x, y] = project(airport.lon, airport.lat);
  const offset = useMemo(() => airports.findIndex((item) => item.slug === airport.slug) * 0.37, [airport.slug]);

  useFrame((state) => {
    const mesh = ring.current;
    if (!mesh) return;
    const t = ((state.clock.elapsedTime * 0.6 + offset) % 1 + 1) % 1;
    mesh.scale.setScalar(1 + t * 2.4);
    const material = mesh.material as { opacity: number };
    material.opacity = (1 - t) * 0.8;
  });

  return (
    <group position={[x, SLAB, -y]}>
      {/* blue base */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.09, 0.11, 0.06, 16]} />
        <meshStandardMaterial color={colors.blue} emissive={colors.blue} emissiveIntensity={1.2} />
      </mesh>
      {/* orange pin head */}
      <mesh position={[0, 0.13, 0]} scale={hovered ? 1.5 : 1}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={colors.orange} toneMapped={false} />
      </mesh>
      {/* orange pulse */}
      <mesh ref={ring} position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.1, 0.13, 32]} />
        <meshBasicMaterial color={colors.orange} transparent opacity={0.6} toneMapped={false} depthWrite={false} />
      </mesh>
      {/* generous invisible hit area, easy to hit with a finger */}
      <mesh
        position={[0, 0.1, 0]}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(airport.slug);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onHover(null);
          document.body.style.cursor = "";
        }}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(airport.slug);
        }}
      >
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {hovered && (
        <Html position={[0, 0.35, 0]} center distanceFactor={9} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          <div className="rounded-xl bg-white px-3 py-2 text-center whitespace-nowrap shadow-lift">
            <div className="font-sans text-sm font-bold text-navy-800">{airport.code}</div>
            <div className="font-sans text-xs text-ink-muted">{airport.name}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function Framing() {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    const portrait = size.width / size.height < 0.9;
    const wide = size.width / size.height > 1.6;
    camera.position.set(3.3, portrait ? 11.5 : wide ? 6.4 : 8, portrait ? 8.6 : wide ? 5.2 : 6.4);
    camera.lookAt(3.2, 0, 0.9);
  }, [camera, size]);
  return null;
}

/** Low-poly California with glowing airport pins and animated route arcs. */
export default function MapScene({ tier, active, onFail, onSelect }: SceneProps & MapSceneExtra) {
  const colors = useBrandColors();
  const [hovered, setHovered] = useState<AirportSlug | null>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <SceneCanvas tier={tier} active={active} onFail={onFail} camera={{ position: [3.3, 8, 6.4], fov: 38 }} touchAction="pan-y">
      <color attach="background" args={[colors.navy]} />
      <fog attach="fog" args={[colors.navy, 9, 24]} />
      <ambientLight intensity={0.7} color="#9ec0ff" />
      <directionalLight position={[3, 9, 5]} intensity={1.6} color="#ffffff" />
      <directionalLight position={[-6, 4, -4]} intensity={1.4} color={colors.blueGlow} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3, -0.05, -2]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color={colors.navyDeep} roughness={1} />
      </mesh>

      <Silhouette />
      <Arcs />
      {airports.map((airport) => (
        <Pin key={airport.slug} airport={airport} hovered={hovered === airport.slug} onHover={setHovered} onSelect={onSelect} />
      ))}
      <Framing />
    </SceneCanvas>
  );
}
