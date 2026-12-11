"use client";

import { useLayoutEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import { CatmullRomCurve3, Color, Group, InstancedMesh, Object3D, Vector3 } from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import type { SceneProps } from "@/components/three/SceneHost";
import { PlaneModel, ProceduralVehicle } from "@/components/three/models";
import { Stars, seededRandom } from "@/components/three/scenery";
import { journeyStore } from "@/components/three/journeyStore";
import { useBrandColors } from "@/lib/brandColors";
import { clamp01, easeOutBack, smoothstep } from "@/lib/ease";

/* ---------- camera path: one waypoint per beat of the story ---------- */
const CAMERA_POINTS = [
  new Vector3(0, 2.6, 16), // approach
  new Vector3(1.2, 2.2, 6), // step 1: book
  new Vector3(-1.5, 5.5, -8), // plane crosses the sky
  new Vector3(0, 2.6, -21), // step 2: confirm
  new Vector3(0, 4.2, -40), // approaching the airport
  new Vector3(0, 1.1, -56), // landing on the runway lights
  new Vector3(2.8, 1.8, -70), // step 3: meet your chauffeur
];
const LOOK_POINTS = [
  new Vector3(0, 2.2, 0),
  new Vector3(0, 2.6, -1),
  new Vector3(6, 9.5, -22),
  new Vector3(0, 2.6, -28),
  new Vector3(0, 1.2, -52),
  new Vector3(0, 0.6, -72),
  new Vector3(0, 0.9, -79),
];

/* ---------- street: instanced buildings either side of the road ---------- */
function Street({ count }: { count: number }) {
  const colors = useBrandColors();
  const mesh = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const target = mesh.current;
    if (!target) return;
    const random = seededRandom(17);
    const dummy = new Object3D();
    const tint = new Color();
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const width = 2.2 + random() * 2.6;
      const height = 4 + random() * 14;
      dummy.position.set(side * (8 + random() * 6 + width / 2), height / 2, 14 - (i / count) * 52);
      dummy.scale.set(width, height, 2.4 + random() * 2.4);
      dummy.updateMatrix();
      target.setMatrixAt(i, dummy.matrix);
      tint.set(colors.navy).lerp(new Color(colors.blue), random() * 0.1);
      target.setColorAt(i, tint);
    }
    target.instanceMatrix.needsUpdate = true;
    if (target.instanceColor) target.instanceColor.needsUpdate = true;
  }, [count, colors]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ffffff" roughness={0.7} metalness={0.25} emissive={colors.deepBlue} emissiveIntensity={0.12} />
    </instancedMesh>
  );
}

/* ---------- step 1: floating glass cards ---------- */
function GlassCard({ position, phase, children, refCallback }: { position: [number, number, number]; phase: number; children: ReactNode; refCallback: (g: Group | null) => void }) {
  const colors = useBrandColors();
  const group = useRef<Group>(null);
  useFrame((state) => {
    const g = group.current;
    if (g) g.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2 + phase) * 0.12;
  });
  return (
    <group position={position} ref={refCallback}>
      <group ref={group}>
        <RoundedBox args={[1.8, 2.3, 0.06]} radius={0.12} smoothness={3}>
          <meshPhysicalMaterial color={colors.blueLight} transparent opacity={0.28} roughness={0.05} metalness={0.1} clearcoat={1} />
        </RoundedBox>
        <RoundedBox args={[1.86, 2.36, 0.02]} radius={0.14} smoothness={3} position={[0, 0, -0.03]}>
          <meshBasicMaterial color={colors.blueGlow} transparent opacity={0.35} toneMapped={false} />
        </RoundedBox>
        {children}
      </group>
    </group>
  );
}

function CalendarIcon() {
  const colors = useBrandColors();
  const cells = useMemo(() => Array.from({ length: 12 }, (_, i) => ({ x: (i % 4) * 0.32 - 0.48, y: -Math.floor(i / 4) * 0.3 + 0.1, hot: i === 6 })), []);
  return (
    <group position={[0, 0.1, 0.06]}>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.3, 0.28, 0.05]} />
        <meshBasicMaterial color={colors.blue} toneMapped={false} />
      </mesh>
      {cells.map((cell, i) => (
        <mesh key={i} position={[cell.x, cell.y, 0]}>
          <boxGeometry args={[0.22, 0.2, 0.04]} />
          <meshBasicMaterial color={cell.hot ? colors.orange : "#ffffff"} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function PinIcon() {
  const colors = useBrandColors();
  return (
    <group position={[0, 0.1, 0.08]}>
      <mesh position={[0, 0.25, 0]}>
        <sphereGeometry args={[0.42, 20, 20]} />
        <meshBasicMaterial color={colors.orange} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.22, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.36, 0.7, 20]} />
        <meshBasicMaterial color={colors.orange} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.25, 0.3]}>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshBasicMaterial color={colors.navy} />
      </mesh>
    </group>
  );
}

function VehicleIcon() {
  return (
    <group position={[0, -0.2, 0.2]} rotation={[0.25, -0.7, 0]} scale={0.32}>
      <ProceduralVehicle shape="sedan" paint="#2f6fe0" lightsOn />
    </group>
  );
}

/* ---------- step 2: check badge ---------- */
function CheckBadge({ refCallback }: { refCallback: (g: Group | null) => void }) {
  const colors = useBrandColors();
  return (
    <group ref={refCallback} position={[0, 2.8, -28]}>
      <mesh>
        <torusGeometry args={[1.25, 0.1, 16, 48]} />
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <circleGeometry args={[1.18, 48]} />
        <meshBasicMaterial color={colors.blue} transparent opacity={0.85} toneMapped={false} />
      </mesh>
      <mesh position={[-0.32, -0.14, 0.06]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.5, 0.17, 0.1]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <mesh position={[0.17, 0.04, 0.06]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.0, 0.17, 0.1]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <pointLight color={colors.blueGlow} intensity={20} distance={14} decay={2} />
    </group>
  );
}

/* ---------- airport: runway with edge, centre and approach lights ---------- */
function Runway({ lights }: { lights: number }) {
  const colors = useBrandColors();
  const edge = useRef<InstancedMesh>(null);
  const centre = useRef<InstancedMesh>(null);
  const approach = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const dummy = new Object3D();
    const place = (mesh: InstancedMesh | null, items: [number, number, number, number?][]) => {
      if (!mesh) return;
      items.forEach(([x, y, z, sx], i) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(sx ?? 1, 1, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    };
    const edgeItems: [number, number, number][] = [];
    for (let i = 0; i < lights; i++) {
      const z = -38 - i * (40 / lights);
      edgeItems.push([-3.4, 0.08, z], [3.4, 0.08, z]);
    }
    const centreItems: [number, number, number][] = [];
    for (let i = 0; i < lights; i++) centreItems.push([0, 0.03, -38 - i * (40 / lights)]);
    const approachItems: [number, number, number, number][] = [];
    for (let i = 0; i < 6; i++) approachItems.push([0, 0.1, -36 + i * 1.6, 1 + i * 0.35]);
    place(edge.current, edgeItems);
    place(centre.current, centreItems);
    place(approach.current, approachItems);
  }, [lights]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -58]}>
        <planeGeometry args={[7.6, 46]} />
        <meshStandardMaterial color="#0b1c36" roughness={0.6} metalness={0.3} />
      </mesh>
      <instancedMesh ref={edge} args={[undefined, undefined, lights * 2]} frustumCulled={false}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={centre} args={[undefined, undefined, lights]} frustumCulled={false}>
        <boxGeometry args={[0.18, 0.04, 1.1]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={approach} args={[undefined, undefined, 6]} frustumCulled={false}>
        <boxGeometry args={[1.4, 0.1, 0.12]} />
        <meshBasicMaterial color={colors.orange} toneMapped={false} />
      </instancedMesh>
      {/* terminal and tower */}
      <mesh position={[-13, 1.6, -64]}>
        <boxGeometry args={[9, 3.2, 14]} />
        <meshStandardMaterial color="#0d2a50" emissive={colors.blue} emissiveIntensity={0.35} roughness={0.5} />
      </mesh>
      <mesh position={[-9.4, 5, -58]}>
        <cylinderGeometry args={[0.5, 0.7, 10, 10]} />
        <meshStandardMaterial color="#12335f" emissive={colors.blue} emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-9.4, 10.4, -58]}>
        <sphereGeometry args={[0.9, 12, 12]} />
        <meshBasicMaterial color={colors.orange} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------- step 3: pickup point ---------- */
function Pickup() {
  const colors = useBrandColors();
  return (
    <group position={[0, 0, -79]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[2.6, 2.85, 48]} />
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[2.6, 48]} />
        <meshBasicMaterial color={colors.blue} transparent opacity={0.18} toneMapped={false} />
      </mesh>
      <mesh position={[0, 3, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 6, 32, 1, true]} />
        <meshBasicMaterial color={colors.blueGlow} transparent opacity={0.07} toneMapped={false} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 4, 0]} color={colors.blueGlow} intensity={30} distance={16} decay={2} />
    </group>
  );
}

interface RigProps {
  cards: MutableRefObject<(Group | null)[]>;
  badge: MutableRefObject<Group | null>;
  plane: MutableRefObject<Group | null>;
  car: MutableRefObject<Group | null>;
  door: MutableRefObject<number>;
}

/** Reads scroll progress and drives the camera and every animated object. */
function JourneyRig({ cards, badge, plane, car, door }: RigProps) {
  const cameraCurve = useMemo(() => new CatmullRomCurve3(CAMERA_POINTS, false, "catmullrom", 0.5), []);
  const lookCurve = useMemo(() => new CatmullRomCurve3(LOOK_POINTS, false, "catmullrom", 0.5), []);
  const tmp = useMemo(() => ({ p: new Vector3(), l: new Vector3() }), []);
  const current = useRef(0);

  useFrame((state, delta) => {
    current.current += (journeyStore.progress - current.current) * (1 - Math.exp(-delta * 5));
    const u = clamp01(current.current);

    cameraCurve.getPoint(u, tmp.p);
    lookCurve.getPoint(u, tmp.l);
    state.camera.position.copy(tmp.p);
    state.camera.lookAt(tmp.l);

    // step 1: cards pop in as we arrive, then fade back as we leave
    const cardIn = smoothstep(0.0, 0.16, u) * (1 - smoothstep(0.22, 0.3, u));
    cards.current.forEach((card, i) => {
      if (!card) return;
      const s = Math.max(0.001, easeOutBack((u / 0.16 - i * 0.12) * 1) * cardIn);
      card.scale.setScalar(s);
      card.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.12;
    });

    // between steps: a plane crosses the sky
    const flight = smoothstep(0.2, 0.46, u);
    if (plane.current) {
      plane.current.visible = flight > 0.001 && flight < 0.999;
      plane.current.position.set(-26 + flight * 54, 13 - flight * 3, -14 - flight * 14);
      plane.current.rotation.set(0, Math.PI / 2, -0.12);
    }

    // step 2: badge pops in
    if (badge.current) {
      const pop = easeOutBack((u - 0.44) / 0.07) * (1 - smoothstep(0.58, 0.64, u));
      badge.current.scale.setScalar(Math.max(0.001, pop));
      badge.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }

    // step 3: car arrives at the pickup point, door light glows
    const arrive = smoothstep(0.74, 0.96, u);
    if (car.current) car.current.position.set(0, 0, -112 + arrive * 33);
    door.current = smoothstep(0.93, 0.99, u);
  });
  return null;
}

/** The Journey: city street, airport and pickup point, driven by scroll. */
export default function JourneyScene({ tier, active, onFail }: SceneProps) {
  const colors = useBrandColors();
  const full = tier === "full";
  const cards = useRef<(Group | null)[]>([null, null, null]);
  const badge = useRef<Group | null>(null);
  const plane = useRef<Group | null>(null);
  const car = useRef<Group | null>(null);
  const door = useRef(0);
  const roadDashes = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const target = roadDashes.current;
    if (!target) return;
    const dummy = new Object3D();
    for (let i = 0; i < 24; i++) {
      dummy.position.set(0, 0.02, 14 - i * 2.2);
      dummy.updateMatrix();
      target.setMatrixAt(i, dummy.matrix);
    }
    target.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <SceneCanvas tier={tier} active={active} onFail={onFail} camera={{ position: [0, 2.6, 16], fov: 52, far: 240 }}>
      <color attach="background" args={[colors.navyDeep]} />
      <fog attach="fog" args={[colors.navy, 14, full ? 90 : 70]} />
      <ambientLight intensity={0.6} color="#8fb4ff" />
      <directionalLight position={[-6, 12, 8]} intensity={1.2} color={colors.blueGlow} />
      <directionalLight position={[8, 6, -20]} intensity={0.8} color={colors.orange} />

      <Stars count={full ? 220 : 100} radius={110} />

      {/* ground and street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -40]}>
        <planeGeometry args={[220, 220]} />
        <meshStandardMaterial color={colors.navyDeep} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, -2]}>
        <planeGeometry args={[7, 44]} />
        <meshStandardMaterial color="#0f2744" roughness={0.5} metalness={0.35} />
      </mesh>
      <instancedMesh ref={roadDashes} args={[undefined, undefined, 24]} frustumCulled={false}>
        <boxGeometry args={[0.14, 0.02, 1.0]} />
        <meshBasicMaterial color={colors.blueGlow} toneMapped={false} />
      </instancedMesh>
      <Street count={full ? 30 : 16} />

      {/* step 1 */}
      <GlassCard position={[-2.4, 2.5, -1]} phase={0} refCallback={(g) => (cards.current[0] = g)}>
        <CalendarIcon />
      </GlassCard>
      <GlassCard position={[0, 3.0, -2.2]} phase={1.7} refCallback={(g) => (cards.current[1] = g)}>
        <PinIcon />
      </GlassCard>
      <GlassCard position={[2.4, 2.5, -1]} phase={3.1} refCallback={(g) => (cards.current[2] = g)}>
        <VehicleIcon />
      </GlassCard>

      {/* between steps */}
      <group ref={plane} visible={false}>
        <PlaneModel scale={1.6} />
      </group>

      {/* step 2 */}
      <CheckBadge refCallback={(g) => (badge.current = g)} />

      {/* airport + step 3 */}
      <Runway lights={full ? 18 : 10} />
      <Pickup />
      <group ref={car} position={[0, 0, -112]}>
        <ProceduralVehicle shape="sedan" paint="#2f6fe0" lightsOn tailGlow={false} doorGlow={door} />
      </group>

      <JourneyRig cards={cards} badge={badge} plane={plane} car={car} door={door} />
    </SceneCanvas>
  );
}
