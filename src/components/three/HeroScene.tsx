"use client";

import { useMemo, useRef } from "react";
import { CatmullRomCurve3, Group, Vector3 } from "three";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import type { SceneProps } from "@/components/three/SceneHost";
import { VehicleModel } from "@/components/three/models";
import { DuskBackdrop, Skyline, Stars, Streaks, buildRibbon, makeSampler, useDisposeOnUnmount } from "@/components/three/scenery";
import { useBrandColors } from "@/lib/brandColors";
import { usePointerRef } from "@/lib/usePointer";
import { fleet } from "@/data/fleet";

const sedan = fleet[0];

/** The coastal highway and the point on it where the car sits (0 to 1 along the road). */
const ROAD_CURVE = new CatmullRomCurve3([
  new Vector3(-26, 0, 14),
  new Vector3(-12, 0, 8),
  new Vector3(-2, 0, 1),
  new Vector3(9, 0, -9),
  new Vector3(24, 0, -26),
  new Vector3(44, 0, -48),
]);
const ROAD_SAMPLER = makeSampler(ROAD_CURVE);
const CAR_SPOT = (() => {
  const position = new Vector3();
  const tangent = new Vector3();
  ROAD_SAMPLER.sample(0.36, position, tangent);
  return { position, yaw: Math.atan2(tangent.x, tangent.z) };
})();

function Road() {
  const colors = useBrandColors();
  const curve = ROAD_CURVE;
  const sampler = ROAD_SAMPLER;
  const geometries = useMemo(
    () => ({
      road: buildRibbon(curve, 4.2, 0, 0, 140),
      edgeL: buildRibbon(curve, 0.07, -3.7, 0.02, 140),
      edgeR: buildRibbon(curve, 0.07, 3.7, 0.02, 140),
      verge: buildRibbon(curve, 9, 0, -0.04, 60),
    }),
    [curve],
  );
  useDisposeOnUnmount(...Object.values(geometries));

  const car = useRef<Group>(null);
  const spot = CAR_SPOT;

  useFrame((state) => {
    const group = car.current;
    if (!group) return;
    group.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.012;
  });

  return (
    <>
      <mesh geometry={geometries.verge}>
        <meshStandardMaterial color={colors.navyDeep} roughness={1} />
      </mesh>
      <mesh geometry={geometries.road}>
        <meshStandardMaterial color="#0f2744" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh geometry={geometries.edgeL}>
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </mesh>
      <mesh geometry={geometries.edgeR}>
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </mesh>

      {/* blue light trails in the oncoming lane, orange tail-light trails in our lane */}
      <Streaks sampler={sampler} count={26} lane={2.0} speed={-2.2} color={colors.blueGlow} length={[3, 7]} seed={21} />
      <Streaks sampler={sampler} count={18} lane={-1.7} speed={1.4} color={colors.orange} length={[1.6, 3.6]} seed={33} />
      <Streaks sampler={sampler} count={14} lane={0} speed={1.4} color="#ffffff" length={[0.9, 1.1]} y={0.03} seed={5} />

      <group ref={car} position={spot.position} rotation={[0, spot.yaw, 0]}>
        <VehicleModel vehicle={sedan} paint="#5a8dff" tailGlow />
        <pointLight position={[-3, 3, 6]} color="#dbe8ff" intensity={110} distance={16} decay={2} />
      </group>
    </>
  );
}

function Rig() {
  const pointer = usePointerRef();
  const target = useMemo(() => new Vector3(), []);
  const base = useMemo(() => new Vector3(), []);

  useFrame((state, delta) => {
    const { camera, size } = state;
    const portrait = size.width / size.height < 0.85;
    const k = 1 - Math.pow(0.001, delta);
    if (portrait) {
      // Phones: the car sits in the top half, above the headline text.
      base.set(CAR_SPOT.position.x + 3.6, 3.4, CAR_SPOT.position.z + 24);
    } else {
      base.set(5.6, 2.3, 9.6);
    }
    target.set(base.x + pointer.current.x * 0.9, base.y + pointer.current.y * 0.4, base.z);
    camera.position.lerp(target, k * 0.6);
    // Wide screens look slightly left of the car so it sits right of the headline.
    if (portrait) camera.lookAt(CAR_SPOT.position.x + 0.2, -7.5, CAR_SPOT.position.z);
    else camera.lookAt(-2.4, 0.8, -3.4);
  });
  return null;
}

/** Hero scene: a glossy sedan on a curved coastal highway at dusk. */
export default function HeroScene({ tier, active, onFail }: SceneProps) {
  const colors = useBrandColors();
  const full = tier === "full";

  return (
    <SceneCanvas tier={tier} active={active} onFail={onFail} camera={{ position: [5.2, 2.1, 8.2], fov: 42, far: 260 }}>
      <color attach="background" args={[colors.navyDeep]} />
      <fog attach="fog" args={[colors.navy, 22, full ? 95 : 75]} />

      <ambientLight intensity={0.55} color="#8fb4ff" />
      <directionalLight position={[-8, 10, 6]} intensity={1.4} color={colors.blueGlow} />
      <directionalLight position={[10, 4, -12]} intensity={1.1} color={colors.orange} />

      {full && (
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.2} color={colors.blueGlow} position={[-6, 4, 4]} scale={[8, 3, 1]} />
          <Lightformer form="rect" intensity={2.4} color={colors.orange} position={[8, 2, -8]} scale={[10, 2, 1]} />
          <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, 8, 0]} scale={4} rotation={[Math.PI / 2, 0, 0]} />
        </Environment>
      )}

      <DuskBackdrop />
      <Stars count={full ? 260 : 120} />
      <Skyline count={full ? 70 : 36} center={[8, 0, -62]} spread={[110, 18]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -30]}>
        <planeGeometry args={[320, 220]} />
        <meshStandardMaterial color={colors.navyDeep} roughness={0.9} />
      </mesh>

      <Road />
      <Rig />
    </SceneCanvas>
  );
}
