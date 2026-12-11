"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Group, InstancedMesh, Object3D } from "three";
import { useFrame } from "@react-three/fiber";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import type { SceneProps } from "@/components/three/SceneHost";
import { PlaneModel, ProceduralVehicle } from "@/components/three/models";
import { Particles, seededRandom } from "@/components/three/scenery";
import { useBrandColors } from "@/lib/brandColors";

export type ObjectKind = "airport" | "corporate" | "chauffeur" | "events" | "particles";

export interface ObjectSceneExtra {
  kind: ObjectKind;
}

/** Plane circling above a line of runway lights. */
function AirportObject({ lights }: { lights: number }) {
  const colors = useBrandColors();
  const plane = useRef<Group>(null);
  const edge = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = edge.current;
    if (!mesh) return;
    const dummy = new Object3D();
    for (let i = 0; i < lights; i++) {
      const z = 4 - i * 0.8;
      const spread = 0.8 + (i / lights) * 0.9;
      dummy.position.set(-spread, -1.6, z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i * 2, dummy.matrix);
      dummy.position.set(spread, -1.6, z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i * 2 + 1, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [lights]);

  useFrame((state) => {
    const g = plane.current;
    if (!g) return;
    const t = state.clock.elapsedTime * 0.5;
    g.position.set(Math.sin(t) * 2.2, 0.4 + Math.sin(t * 1.7) * 0.2, Math.cos(t) * 1.4);
    g.rotation.set(0, t + Math.PI / 2, Math.cos(t) * 0.25);
  });

  return (
    <group rotation={[0.1, -0.5, 0]}>
      <group ref={plane}>
        <PlaneModel scale={1.1} />
      </group>
      <instancedMesh ref={edge} args={[undefined, undefined, lights * 2]} frustumCulled={false}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </instancedMesh>
      <mesh position={[0, -1.62, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.2, 9]} />
        <meshBasicMaterial color={colors.blue} transparent opacity={0.15} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Rotating glass skyline. */
function CorporateObject() {
  const colors = useBrandColors();
  const group = useRef<Group>(null);
  const towers = useMemo(() => {
    const random = seededRandom(9);
    return Array.from({ length: 13 }, (_, i) => {
      const angle = (i / 13) * Math.PI * 2;
      const radius = 0.6 + random() * 1.6;
      return { x: Math.cos(angle * 1.7) * radius, z: Math.sin(angle * 1.7) * radius, h: 0.9 + random() * 2.6, w: 0.35 + random() * 0.35 };
    });
  }, []);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={group} position={[0, -1.4, 0]} rotation={[0.12, 0, 0]}>
      {towers.map((tower, i) => (
        <group key={i} position={[tower.x, tower.h / 2, tower.z]}>
          <mesh>
            <boxGeometry args={[tower.w, tower.h, tower.w]} />
            <meshPhysicalMaterial color={colors.blueLight} transparent opacity={0.22} roughness={0.05} metalness={0.2} clearcoat={1} />
          </mesh>
          <mesh>
            <boxGeometry args={[tower.w + 0.01, tower.h + 0.01, tower.w + 0.01]} />
            <meshBasicMaterial color={i % 4 === 0 ? colors.orange : colors.blueGlow} wireframe toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Car with a floating key above it. */
function ChauffeurObject() {
  const colors = useBrandColors();
  const key = useRef<Group>(null);
  const car = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (key.current) {
      key.current.position.y = 1.7 + Math.sin(t * 1.5) * 0.14;
      key.current.rotation.y = t * 0.9;
    }
    if (car.current) car.current.rotation.y = -0.6 + Math.sin(t * 0.4) * 0.15;
  });

  return (
    <group>
      <group ref={car} position={[0, -1.2, 0]} scale={0.62}>
        <ProceduralVehicle shape="sedan" paint="#1d4f9c" tailGlow={false} />
      </group>
      <group ref={key} position={[0, 1.7, 0]} rotation={[0.3, 0, 0.5]}>
        <mesh>
          <torusGeometry args={[0.28, 0.07, 12, 32]} />
          <meshStandardMaterial color={colors.orange} emissive={colors.orange} emissiveIntensity={0.7} metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.9, 10]} />
          <meshStandardMaterial color={colors.orange} emissive={colors.orange} emissiveIntensity={0.7} metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0.1, -0.9, 0]}>
          <boxGeometry args={[0.18, 0.08, 0.08]} />
          <meshStandardMaterial color={colors.orange} emissive={colors.orange} emissiveIntensity={0.7} metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0.1, -0.74, 0]}>
          <boxGeometry args={[0.14, 0.08, 0.08]} />
          <meshStandardMaterial color={colors.orange} emissive={colors.orange} emissiveIntensity={0.7} metalness={0.8} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}

/** One component serves all five hero objects. Small, light and transparent. */
export default function ObjectScene({ tier, active, onFail, kind }: SceneProps & ObjectSceneExtra) {
  const colors = useBrandColors();
  const full = tier === "full";

  return (
    <SceneCanvas tier={tier} active={active} onFail={onFail} camera={{ position: [0, 0.6, 7], fov: 40 }} transparent>
      <ambientLight intensity={0.8} color="#9ec0ff" />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-5, 2, -3]} intensity={1.6} color={colors.blueGlow} />
      <pointLight position={[3, 1, -3]} intensity={25} color={colors.orange} distance={12} decay={2} />

      {kind === "airport" && <AirportObject lights={full ? 10 : 6} />}
      {kind === "corporate" && <CorporateObject />}
      {kind === "chauffeur" && <ChauffeurObject />}
      {kind === "events" && (
        <>
          <Particles count={full ? 26 : 14} radius={3} size={0.16} color={colors.orange} seed={2} drift={0.1} />
          <Particles count={full ? 26 : 14} radius={3} size={0.12} color={colors.blueGlow} seed={8} drift={0.14} />
          <Particles count={full ? 18 : 8} radius={3} size={0.08} color="#ffffff" seed={13} drift={0.08} />
        </>
      )}
      {kind === "particles" && (
        <>
          <Particles count={full ? 160 : 70} radius={4} size={0.045} color={colors.blueGlow} seed={4} drift={0.12} />
          <Particles count={full ? 40 : 18} radius={4} size={0.05} color={colors.orange} seed={6} drift={0.09} />
        </>
      )}
    </SceneCanvas>
  );
}
