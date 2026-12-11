"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { Box3, Color, Group, MeshPhysicalMaterial, MeshStandardMaterial, PointLight, Vector3 } from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useGLTF } from "@react-three/drei";
import { ErrorBoundary } from "@/components/three/ErrorBoundary";
import { useBrandColors } from "@/lib/brandColors";
import type { Vehicle } from "@/data/fleet";

/* ------------------------------------------------------------------ */
/* Optional real GLB models                                            */
/* ------------------------------------------------------------------ */

let manifest: Promise<Set<string>> | null = null;

/**
 * public/models/manifest.json is generated automatically before "npm run dev" and "npm run build"
 * (see scripts/models-manifest.mjs). It lists the .glb files that exist, so the site never requests
 * a missing file and the browser console stays clean.
 */
function glbExists(file: string): Promise<boolean> {
  if (!manifest) {
    manifest = fetch("/models/manifest.json")
      .then((response) => (response.ok ? (response.json() as Promise<{ files?: string[] }>) : { files: [] }))
      .then((data) => new Set(data.files ?? []))
      .catch(() => new Set<string>());
  }
  return manifest.then((files) => files.has(file));
}

function GlbModel({ file, length }: { file: string; length: number }) {
  // Draco decoder files are served from /public/draco, so no remote files are fetched.
  const gltf = useGLTF(`/models/${file}`, "/draco/");

  const object = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const box = new Box3().setFromObject(clone);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const wrapper = new Group();
    // Make the longest horizontal side run along Z (the direction vehicles face).
    const turn = size.x > size.z;
    const longest = Math.max(size.x, size.z) || 1;
    const scale = length / longest;
    clone.position.set(-center.x, -box.min.y, -center.z);
    const inner = new Group();
    inner.add(clone);
    inner.scale.setScalar(scale);
    if (turn) inner.rotation.y = -Math.PI / 2;
    wrapper.add(inner);
    return wrapper;
  }, [gltf, length]);

  return <primitive object={object} />;
}

interface OptionalModelProps {
  /** File name inside /public/models, for example "e-class.glb". */
  file: string;
  /** Target length in scene units. */
  length: number;
  /** Shown when the file is missing, still loading, or fails to load. */
  fallback: ReactNode;
}

/** Loads a real GLB if it exists in /public/models, otherwise shows the procedural fallback. */
export function OptionalModel({ file, length, fallback }: OptionalModelProps) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let alive = true;
    glbExists(file).then((ok) => {
      if (alive) setAvailable(ok);
    });
    return () => {
      alive = false;
    };
  }, [file]);

  if (!available) return <>{fallback}</>;
  return (
    <ErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GlbModel file={file} length={length} />
      </Suspense>
    </ErrorBoundary>
  );
}

/* ------------------------------------------------------------------ */
/* Procedural vehicles                                                 */
/* ------------------------------------------------------------------ */

interface Spec {
  length: number;
  width: number;
  bodyH: number;
  bodyY: number;
  cabL: number;
  cabW: number;
  cabH: number;
  cabY: number;
  cabZ: number;
  wheelR: number;
  wheelX: number;
  wheelZ: number;
}

const SPECS: Record<Vehicle["shape"], Spec> = {
  sedan: { length: 4.7, width: 1.85, bodyH: 0.55, bodyY: 0.6, cabL: 2.4, cabW: 1.62, cabH: 0.52, cabY: 1.12, cabZ: -0.2, wheelR: 0.36, wheelX: 0.9, wheelZ: 1.5 },
  suv: { length: 4.9, width: 2.0, bodyH: 0.78, bodyY: 0.82, cabL: 3.3, cabW: 1.82, cabH: 0.64, cabY: 1.52, cabZ: -0.3, wheelR: 0.43, wheelX: 1.0, wheelZ: 1.55 },
  van: { length: 5.9, width: 2.0, bodyH: 1.25, bodyY: 1.0, cabL: 5.2, cabW: 1.9, cabH: 0.7, cabY: 1.95, cabZ: -0.2, wheelR: 0.43, wheelX: 1.0, wheelZ: 1.95 },
};


interface DoorLightProps {
  intensity: MutableRefObject<number>;
  color: string;
  position: [number, number, number];
  length: number;
}

/** Glowing door strip and light. Brightness is read from a ref each frame, so no React re-renders. */
function DoorLight({ intensity, color, position, length }: DoorLightProps) {
  const material = useRef<MeshStandardMaterial>(null);
  const light = useRef<PointLight>(null);

  useFrame(() => {
    const value = intensity.current;
    if (material.current) {
      material.current.emissiveIntensity = value * 4;
      material.current.opacity = 0.25 + value * 0.75;
    }
    if (light.current) light.current.intensity = value * 8;
  });

  return (
    <>
      <mesh position={position}>
        <boxGeometry args={[0.02, 0.06, length]} />
        <meshStandardMaterial ref={material} color={color} emissive={color} emissiveIntensity={0} transparent opacity={0.25} toneMapped={false} />
      </mesh>
      <pointLight ref={light} position={[position[0] + 0.6, 0.5, position[2]]} color={color} intensity={0} distance={5} decay={2} />
    </>
  );
}

export interface ProceduralVehicleProps {
  shape: Vehicle["shape"];
  /** Paint colour. Defaults to deep navy. */
  paint?: string;
  /** Switch headlights and tail-lights on. */
  lightsOn?: boolean;
  /** Glowing orange pool of light behind the car. */
  tailGlow?: boolean;
  /** Door light (used at the pickup point). A ref holding 0 to 1, read every frame. */
  doorGlow?: MutableRefObject<number>;
}

/** A stylised luxury vehicle built from primitives. Needs no external files. Faces +Z. */
export function ProceduralVehicle({ shape, paint, lightsOn = true, tailGlow = false, doorGlow }: ProceduralVehicleProps) {
  const colors = useBrandColors();
  const spec = SPECS[shape];

  const mats = useMemo(() => {
    const body = new MeshPhysicalMaterial({
      color: new Color(paint ?? colors.navy).multiplyScalar(1),
      metalness: 0.5,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const glass = new MeshPhysicalMaterial({ color: "#071225", metalness: 0.9, roughness: 0.06, clearcoat: 1 });
    const tyre = new MeshStandardMaterial({ color: "#0b0f17", roughness: 0.8 });
    const rim = new MeshStandardMaterial({ color: "#c7d2e3", metalness: 1, roughness: 0.25 });
    const head = new MeshStandardMaterial({ color: "#eaf4ff", emissive: new Color("#cfe6ff"), emissiveIntensity: lightsOn ? 3 : 0.2, toneMapped: false });
    const tail = new MeshStandardMaterial({ color: colors.orange, emissive: new Color(colors.orange), emissiveIntensity: lightsOn ? 3.2 : 0.3, toneMapped: false });
    return { body, glass, tyre, rim, head, tail };
  }, [paint, colors, lightsOn]);

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((material) => material.dispose());
    };
  }, [mats]);

  const wheels: [number, number][] = [
    [spec.wheelX, spec.wheelZ],
    [-spec.wheelX, spec.wheelZ],
    [spec.wheelX, -spec.wheelZ],
    [-spec.wheelX, -spec.wheelZ],
  ];
  const front = spec.length / 2;
  const lightY = spec.bodyY + (shape === "van" ? 0.05 : 0.08);

  return (
    <group>
      {/* body and cabin */}
      <RoundedBox args={[spec.width, spec.bodyH, spec.length]} radius={0.18} smoothness={3} position={[0, spec.bodyY, 0]} material={mats.body} />
      <RoundedBox args={[spec.cabW, spec.cabH, spec.cabL]} radius={0.2} smoothness={3} position={[0, spec.cabY, spec.cabZ]} material={mats.glass} />
      <RoundedBox
        args={[spec.cabW - 0.08, 0.07, spec.cabL - (shape === "van" ? 0.3 : 0.55)]}
        radius={0.03}
        smoothness={2}
        position={[0, spec.cabY + spec.cabH / 2, spec.cabZ - (shape === "van" ? 0 : 0.05)]}
        material={mats.body}
      />

      {/* wheels */}
      {wheels.map(([x, z]) => (
        <group key={`${x}-${z}`} position={[x, spec.wheelR, z]} rotation={[0, 0, Math.PI / 2]}>
          <mesh material={mats.tyre}>
            <cylinderGeometry args={[spec.wheelR, spec.wheelR, 0.28, 20]} />
          </mesh>
          <mesh material={mats.rim} position={[0, x > 0 ? 0.01 : -0.01, 0]}>
            <cylinderGeometry args={[spec.wheelR * 0.62, spec.wheelR * 0.62, 0.3, 16]} />
          </mesh>
        </group>
      ))}

      {/* headlights */}
      {[-1, 1].map((side) => (
        <mesh key={`h${side}`} position={[side * spec.width * 0.32, lightY, front + 0.005]} material={mats.head}>
          <boxGeometry args={[spec.width * 0.2, 0.09, 0.05]} />
        </mesh>
      ))}

      {/* tail-lights */}
      {[-1, 1].map((side) => (
        <mesh key={`t${side}`} position={[side * spec.width * 0.32, lightY, -front - 0.005]} material={mats.tail}>
          <boxGeometry args={[spec.width * 0.24, 0.1, 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, lightY, -front - 0.005]} material={mats.tail}>
        <boxGeometry args={[spec.width * 0.34, 0.035, 0.05]} />
      </mesh>
      {tailGlow && lightsOn && <pointLight position={[0, 0.6, -front - 0.8]} color={colors.orange} intensity={6} distance={7} decay={2} />}

      {/* door light strip, glows at the pickup point */}
      {doorGlow && (
        <DoorLight
          intensity={doorGlow}
          color={colors.blueGlow}
          position={[spec.width / 2 + 0.012, spec.bodyY - 0.05, spec.cabZ]}
          length={spec.cabL * 0.6}
        />
      )}
    </group>
  );
}

interface VehicleModelProps extends Omit<ProceduralVehicleProps, "shape"> {
  vehicle: Pick<Vehicle, "shape" | "glb">;
}

/** A vehicle: the real GLB when public/models has it, the procedural model otherwise. */
export function VehicleModel({ vehicle, ...rest }: VehicleModelProps) {
  return (
    <OptionalModel
      file={vehicle.glb}
      length={SPECS[vehicle.shape].length}
      fallback={<ProceduralVehicle shape={vehicle.shape} {...rest} />}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Procedural aircraft                                                 */
/* ------------------------------------------------------------------ */

/** Stylised passenger jet from primitives. Faces +Z. About 3.4 units long. */
export function ProceduralPlane({ scale = 1 }: { scale?: number }) {
  const colors = useBrandColors();
  const mats = useMemo(
    () => ({
      hull: new MeshStandardMaterial({ color: "#f3f7ff", metalness: 0.4, roughness: 0.35 }),
      accent: new MeshStandardMaterial({ color: colors.blue, metalness: 0.5, roughness: 0.4 }),
      beacon: new MeshStandardMaterial({ color: colors.orange, emissive: new Color(colors.orange), emissiveIntensity: 3, toneMapped: false }),
      nav: new MeshStandardMaterial({ color: colors.blueGlow, emissive: new Color(colors.blueGlow), emissiveIntensity: 3, toneMapped: false }),
    }),
    [colors],
  );

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((material) => material.dispose());
    };
  }, [mats]);

  return (
    <group scale={scale}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.hull}>
        <cylinderGeometry args={[0.24, 0.24, 2.8, 16]} />
      </mesh>
      <mesh position={[0, 0, 1.55]} rotation={[Math.PI / 2, 0, 0]} material={mats.hull}>
        <coneGeometry args={[0.24, 0.5, 16]} />
      </mesh>
      <mesh position={[0, 0.02, -1.55]} rotation={[-Math.PI / 2, 0, 0]} material={mats.hull}>
        <coneGeometry args={[0.24, 0.5, 16]} />
      </mesh>
      {/* wings */}
      <mesh position={[0.95, -0.04, 0.1]} rotation={[0, -0.45, 0.04]} material={mats.hull}>
        <boxGeometry args={[1.9, 0.05, 0.62]} />
      </mesh>
      <mesh position={[-0.95, -0.04, 0.1]} rotation={[0, 0.45, -0.04]} material={mats.hull}>
        <boxGeometry args={[1.9, 0.05, 0.62]} />
      </mesh>
      {/* engines */}
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, -0.18, 0.45]} rotation={[Math.PI / 2, 0, 0]} material={mats.accent}>
          <cylinderGeometry args={[0.1, 0.1, 0.5, 12]} />
        </mesh>
      ))}
      {/* tail */}
      <mesh position={[0, 0.42, -1.35]} rotation={[-0.3, 0, 0]} material={mats.accent}>
        <boxGeometry args={[0.05, 0.62, 0.45]} />
      </mesh>
      <mesh position={[0.3, 0.05, -1.4]} rotation={[0, -0.3, 0]} material={mats.hull}>
        <boxGeometry args={[0.7, 0.04, 0.3]} />
      </mesh>
      <mesh position={[-0.3, 0.05, -1.4]} rotation={[0, 0.3, 0]} material={mats.hull}>
        <boxGeometry args={[0.7, 0.04, 0.3]} />
      </mesh>
      {/* lights */}
      <mesh position={[1.75, -0.02, -0.15]} material={mats.nav}>
        <sphereGeometry args={[0.05, 8, 8]} />
      </mesh>
      <mesh position={[-1.75, -0.02, -0.15]} material={mats.beacon}>
        <sphereGeometry args={[0.05, 8, 8]} />
      </mesh>
    </group>
  );
}

/** Real plane.glb if present in /public/models, procedural jet otherwise. */
export function PlaneModel({ scale = 1 }: { scale?: number }) {
  return <OptionalModel file="plane.glb" length={3.4 * scale} fallback={<ProceduralPlane scale={scale} />} />;
}
