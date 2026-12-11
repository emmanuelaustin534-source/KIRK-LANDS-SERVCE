"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import {
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  Float32BufferAttribute,
  InstancedMesh,
  Object3D,
  SRGBColorSpace,
  Vector3,
} from "three";
import { useFrame } from "@react-three/fiber";
import { useBrandColors } from "@/lib/brandColors";

/* ------------------------------------------------------------------ */
/* Deterministic random so scenery is identical on every load          */
/* ------------------------------------------------------------------ */

export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Curve helpers                                                       */
/* ------------------------------------------------------------------ */

export interface CurveSampler {
  /** Writes position and tangent at t (0 to 1, by arc length) into the given vectors. */
  sample: (t: number, position: Vector3, tangent: Vector3) => void;
}

/** Pre-computes a table so per-frame sampling is cheap. */
export function makeSampler(curve: CatmullRomCurve3, steps = 240): CurveSampler {
  const points = curve.getSpacedPoints(steps);
  const tangents = points.map((_, i) => curve.getTangentAt(i / steps));
  return {
    sample(t, position, tangent) {
      const f = (((t % 1) + 1) % 1) * steps;
      const i = Math.floor(f);
      const k = f - i;
      const a = points[i];
      const b = points[Math.min(i + 1, steps)];
      const ta = tangents[i];
      const tb = tangents[Math.min(i + 1, steps)];
      position.lerpVectors(a, b, k);
      tangent.lerpVectors(ta, tb, k).normalize();
    },
  };
}

/** A flat ribbon following a curve, used for roads and lane lines. */
export function buildRibbon(curve: CatmullRomCurve3, halfWidth: number, offset = 0, y = 0, segments = 120): BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const point = new Vector3();
  const tangent = new Vector3();
  const side = new Vector3();
  const up = new Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, point);
    curve.getTangentAt(t, tangent);
    side.crossVectors(tangent, up).normalize();
    const left = point.clone().addScaledVector(side, offset - halfWidth);
    const right = point.clone().addScaledVector(side, offset + halfWidth);
    positions.push(left.x, y, left.z, right.x, y, right.z);
    uvs.push(0, t, 1, t);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** Disposes a geometry when the component unmounts. */
export function useDisposeOnUnmount(...items: ({ dispose: () => void } | null | undefined)[]): void {
  const ref = useRef(items);
  useEffect(() => {
    ref.current = items;
  });
  useEffect(() => {
    return () => ref.current.forEach((item) => item?.dispose());
  }, []);
}

/* ------------------------------------------------------------------ */
/* Skyline: one instanced mesh of low-poly towers                      */
/* ------------------------------------------------------------------ */

interface SkylineProps {
  count?: number;
  seed?: number;
  /** Centre of the skyline and how wide / deep it spreads. */
  center?: [number, number, number];
  spread?: [number, number];
  minHeight?: number;
  maxHeight?: number;
}

export function Skyline({ count = 60, seed = 7, center = [0, 0, -50], spread = [90, 14], minHeight = 3, maxHeight = 16 }: SkylineProps) {
  const colors = useBrandColors();
  const mesh = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const target = mesh.current;
    if (!target) return;
    const random = seededRandom(seed);
    const dummy = new Object3D();
    const tint = new Color();
    for (let i = 0; i < count; i++) {
      const width = 1.6 + random() * 3;
      const height = minHeight + random() * (maxHeight - minHeight);
      dummy.position.set(center[0] + (random() - 0.5) * spread[0], center[1] + height / 2, center[2] + (random() - 0.5) * spread[1]);
      dummy.scale.set(width, height, width * (0.7 + random() * 0.6));
      dummy.updateMatrix();
      target.setMatrixAt(i, dummy.matrix);
      tint.set(colors.navy).lerp(new Color(colors.blue), random() * 0.22);
      target.setColorAt(i, tint);
    }
    target.instanceMatrix.needsUpdate = true;
    if (target.instanceColor) target.instanceColor.needsUpdate = true;
  }, [count, seed, center, spread, minHeight, maxHeight, colors]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ffffff" roughness={0.7} metalness={0.2} emissive={colors.deepBlue} emissiveIntensity={0.35} />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/* Stars                                                               */
/* ------------------------------------------------------------------ */

export function Stars({ count = 260, radius = 120, seed = 3 }: { count?: number; radius?: number; seed?: number }) {
  const geometry = useMemo(() => {
    const random = seededRandom(seed);
    const positions: number[] = [];
    for (let i = 0; i < count; i++) {
      const theta = random() * Math.PI * 2;
      const phi = random() * 0.9 + 0.1;
      positions.push(Math.cos(theta) * Math.sin(phi) * radius, Math.cos(phi) * radius * 0.7 + 12, -Math.abs(Math.sin(theta) * Math.sin(phi)) * radius);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return g;
  }, [count, radius, seed]);

  useDisposeOnUnmount(geometry);

  return (
    <points geometry={geometry} frustumCulled={false}>
      <pointsMaterial color="#cfe0ff" size={0.35} sizeAttenuation fog={false} transparent opacity={0.85} />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Dusk sky: a big gradient plane with a low sun glow                  */
/* ------------------------------------------------------------------ */

export function DuskBackdrop({ position = [0, 18, -95], size = [260, 90] }: { position?: [number, number, number]; size?: [number, number] }) {
  const colors = useBrandColors();
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const sky = ctx.createLinearGradient(0, 0, 0, 256);
      sky.addColorStop(0, colors.navyDeep);
      sky.addColorStop(0.55, colors.deepBlue);
      sky.addColorStop(0.88, "#c2562a");
      sky.addColorStop(1, colors.orange);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 512, 256);
      const glow = ctx.createRadialGradient(300, 250, 4, 300, 250, 120);
      glow.addColorStop(0, "rgba(255,190,110,0.95)");
      glow.addColorStop(0.35, "rgba(255,122,0,0.45)");
      glow.addColorStop(1, "rgba(255,122,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 512, 256);
    }
    const tex = new CanvasTexture(canvas);
    tex.colorSpace = SRGBColorSpace;
    return tex;
  }, [colors]);

  useDisposeOnUnmount(texture);

  return (
    <mesh position={position}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} fog={false} toneMapped={false} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Moving light streaks along a curve (instanced)                      */
/* ------------------------------------------------------------------ */

interface StreaksProps {
  sampler: CurveSampler;
  count: number;
  /** Lateral offset from the road centre. Positive is the right-hand lane. */
  lane: number;
  /** Positive moves along the curve, negative the other way. */
  speed: number;
  color: string;
  length?: [number, number];
  y?: number;
  seed?: number;
}

export function Streaks({ sampler, count, lane, speed, color, length = [2.5, 6], y = 0.14, seed = 11 }: StreaksProps) {
  const mesh = useRef<InstancedMesh>(null);
  const data = useMemo(() => {
    const random = seededRandom(seed);
    return Array.from({ length: count }, () => ({
      t: random(),
      v: 0.6 + random() * 0.8,
      len: length[0] + random() * (length[1] - length[0]),
      jitter: (random() - 0.5) * 0.9,
    }));
  }, [count, length, seed]);

  const scratch = useMemo(() => ({ dummy: new Object3D(), position: new Vector3(), tangent: new Vector3(), side: new Vector3(), up: new Vector3(0, 1, 0) }), []);

  useFrame((state) => {
    const target = mesh.current;
    if (!target) return;
    const time = state.clock.elapsedTime;
    const { dummy, position, tangent, side, up } = scratch;
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      const t = (((item.t + time * speed * item.v * 0.02) % 1) + 1) % 1;
      sampler.sample(t, position, tangent);
      side.crossVectors(tangent, up).normalize();
      dummy.position.copy(position).addScaledVector(side, lane + item.jitter);
      dummy.position.y = y;
      dummy.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
      dummy.scale.set(0.09, 0.09, item.len);
      dummy.updateMatrix();
      target.setMatrixAt(i, dummy.matrix);
    }
    target.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.9} />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/* Floating particles / light orbs (instanced)                         */
/* ------------------------------------------------------------------ */

interface ParticlesProps {
  count: number;
  radius?: number;
  size?: number;
  color: string;
  seed?: number;
  /** Rise speed. */
  drift?: number;
}

export function Particles({ count, radius = 6, size = 0.06, color, seed = 5, drift = 0.15 }: ParticlesProps) {
  const mesh = useRef<InstancedMesh>(null);
  const data = useMemo(() => {
    const random = seededRandom(seed);
    return Array.from({ length: count }, () => ({
      x: (random() - 0.5) * radius * 2,
      y: (random() - 0.5) * radius,
      z: (random() - 0.5) * radius * 1.2,
      phase: random() * Math.PI * 2,
      s: 0.5 + random() * 1.2,
    }));
  }, [count, radius, seed]);
  const dummy = useMemo(() => new Object3D(), []);

  useFrame((state) => {
    const target = mesh.current;
    if (!target) return;
    const time = state.clock.elapsedTime;
    for (let i = 0; i < data.length; i++) {
      const p = data[i];
      const y = ((p.y + time * drift * p.s + radius) % (radius * 1.2)) - radius * 0.6;
      dummy.position.set(p.x + Math.sin(time * 0.4 + p.phase) * 0.3, y, p.z);
      dummy.scale.setScalar(p.s * (0.8 + 0.2 * Math.sin(time * 1.5 + p.phase)));
      dummy.updateMatrix();
      target.setMatrixAt(i, dummy.matrix);
    }
    target.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.85} />
    </instancedMesh>
  );
}
