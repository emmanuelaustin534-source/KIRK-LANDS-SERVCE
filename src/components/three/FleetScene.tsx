"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial, OrbitControls } from "@react-three/drei";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import type { SceneProps } from "@/components/three/SceneHost";
import { VehicleModel } from "@/components/three/models";
import { useBrandColors } from "@/lib/brandColors";
import { fleetBySlug, type FleetSlug } from "@/data/fleet";

export interface FleetSceneExtra {
  slug: FleetSlug;
}

/** Scale so the three very different vehicles fill the turntable similarly. */
const FIT: Record<FleetSlug, number> = {
  "premium-sedan": 1.05,
  "luxury-suv": 1.0,
  "executive-sprinter": 0.82,
};

/** Keeps vertical page scrolling working on touch screens while horizontal drags rotate the car. */
function TouchScrollFix() {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    gl.domElement.style.touchAction = "pan-y";
  }, [gl]);
  return null;
}

/** Fleet turntable: drag to rotate, slow auto-rotate, soft floor reflection. */
export default function FleetScene({ tier, active, onFail, slug }: SceneProps & FleetSceneExtra) {
  const colors = useBrandColors();
  const full = tier === "full";
  const vehicle = fleetBySlug(slug) ?? fleetBySlug("premium-sedan");
  if (!vehicle) return null;

  return (
    <SceneCanvas tier={tier} active={active} onFail={onFail} camera={{ position: [6.4, 2.6, 7.2], fov: 38 }} touchAction="pan-y">
      <color attach="background" args={[colors.navy]} />
      <fog attach="fog" args={[colors.navy, 14, 34]} />

      <ambientLight intensity={0.6} color="#9ec0ff" />
      <directionalLight position={[5, 8, 5]} intensity={1.6} color="#ffffff" />
      <directionalLight position={[-7, 3, -6]} intensity={2} color={colors.blueGlow} />
      <pointLight position={[0, 2, -6]} intensity={30} color={colors.orange} distance={14} decay={2} />

      {full && (
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 6, 0]} scale={[10, 10, 1]} rotation={[Math.PI / 2, 0, 0]} />
          <Lightformer form="rect" intensity={2} color={colors.blueGlow} position={[-8, 2, 2]} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={2} color={colors.orange} position={[8, 1, -4]} scale={[6, 2, 1]} />
        </Environment>
      )}

      <group key={vehicle.slug} scale={FIT[vehicle.slug]}>
        <VehicleModel vehicle={vehicle} paint="#1d4f9c" tailGlow={false} />
      </group>

      {/* floor with a soft reflection (a plain glossy disc on lite) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[7, 64]} />
        {full ? (
          <MeshReflectorMaterial
            blur={[300, 80]}
            resolution={512}
            mixBlur={1}
            mixStrength={0.9}
            roughness={0.9}
            depthScale={0.8}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.2}
            color={colors.navyDeep}
            metalness={0.6}
            mirror={0}
          />
        ) : (
          <meshStandardMaterial color={colors.navyDeep} roughness={0.35} metalness={0.7} />
        )}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[3.4, 3.46, 64]} />
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} transparent opacity={0.8} />
      </mesh>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        autoRotate
        autoRotateSpeed={0.9}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0.9, 0]}
      />
      <TouchScrollFix />
    </SceneCanvas>
  );
}
