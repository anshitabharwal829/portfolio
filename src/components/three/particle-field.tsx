"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/lib/use-theme";

/**
 * A lattice of points arranged on a few concentric shells: reads as a
 * network / neural structure. It tilts toward the cursor (depth parallax)
 * and the nearest points are pushed away, so the pointer "touches" the system.
 */
function Lattice({ count, interactive }: { count: number; interactive: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, base } = useMemo(() => {
    const base = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const shell = 1.2 + (i % 4) * 0.55;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count); // fibonacci sphere
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      base[i * 3] = shell * Math.sin(phi) * Math.cos(theta);
      base[i * 3 + 1] = shell * Math.sin(phi) * Math.sin(theta);
      base[i * 3 + 2] = shell * Math.cos(phi);
    }
    return { base, positions: new Float32Array(base) as Float32Array };
  }, [count]);

  const target = useRef(new THREE.Vector2());
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const ray = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ pointer, clock, camera }, dt) => {
    const p = ref.current;
    if (!p) return;
    target.current.lerp(pointer, 1 - Math.pow(0.001, dt));
    p.rotation.y = clock.elapsedTime * 0.06 + target.current.x * 0.5;
    p.rotation.x = -target.current.y * 0.35;
    if (!interactive) return;
    // pointer position in the points' local space (z=0 plane)
    ray.set(pointer.x, pointer.y, 0.5).unproject(camera).sub(camera.position).normalize();
    const d = -camera.position.z / ray.z;
    tmp.copy(camera.position).addScaledVector(ray, d);
    p.worldToLocal(tmp);
    const attr = p.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const bx = base[i * 3], by = base[i * 3 + 1], bz = base[i * 3 + 2];
      const dx = bx - tmp.x, dy = by - tmp.y, dz = bz - tmp.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const push = dist < 1.1 ? (1.1 - dist) * 0.5 : 0;
      const k = push / (dist || 1);
      arr[i * 3] += (bx + dx * k - arr[i * 3]) * 0.12;
      arr[i * 3 + 1] += (by + dy * k - arr[i * 3 + 1]) * 0.12;
      arr[i * 3 + 2] += (bz + dz * k - arr[i * 3 + 2]) * 0.12;
    }
    attr.needsUpdate = true;
  });

  const light = useTheme() === "light";
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      {/* Additive glow vanishes on a light background, so light theme uses solid indigo/vermilion points. */}
      <pointsMaterial key={light ? "l" : "d"} size={light ? 0.036 : 0.028} sizeAttenuation color={light ? "#3b2a9e" : "#ffb347"} transparent opacity={light ? 0.7 : 0.85} depthWrite={false} blending={light ? THREE.NormalBlending : THREE.AdditiveBlending} />
    </points>
  );
}

export default function ParticleField({ mobile, paused }: { mobile: boolean; paused: boolean }) {
  return (
    <Canvas dpr={mobile ? 1 : [1, 1.75]} camera={{ position: [0, 0, 5.2], fov: 50 }}
      frameloop={paused ? "never" : "always"} gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      aria-hidden>
      <Lattice count={mobile ? 450 : 1800} interactive={!mobile} />
    </Canvas>
  );
}
