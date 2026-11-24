import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import type { Group } from "three";
import { getState } from "../state";

// Shadow soldiers that rise out of the floor when Shadow mode is on.
const SOLDIERS: { p: [number, number]; r: number; s: number; delay: number }[] = [
  { p: [-3.3, -2.6], r: 0.6, s: 1.0, delay: 0 },
  { p: [3.3, -1.6], r: -1.2, s: 1.05, delay: 0.15 },
  { p: [-1.7, 2.0], r: 2.6, s: 0.92, delay: 0.3 },
  { p: [1.9, 1.7], r: -2.6, s: 0.98, delay: 0.45 },
  { p: [-3.4, 0.4], r: 1.4, s: 0.9, delay: 0.6 },
];

function Soldier({ p, r, s, delay }: (typeof SOLDIERS)[number]) {
  const ref = useRef<Group>(null);
  const progress = useRef(getState().shadow ? 1 : 0);
  useFrame(({ clock }, dt) => {
    const g = ref.current;
    if (!g) return;
    const on = getState().shadow;
    // stagger the rise using the delay
    const speed = on ? 0.9 : 1.6;
    progress.current += ((on ? 1 + delay : -delay) - progress.current) * Math.min(1, dt * speed);
    const t = Math.min(1, Math.max(0, progress.current));
    const eased = 1 - Math.pow(1 - t, 3);
    g.position.y = -2.1 + eased * 2.1 + Math.sin(clock.elapsedTime * 1.3 + delay * 10) * 0.02 * eased;
    g.visible = t > 0.01;
  });
  return (
    <group ref={ref} position={[p[0], -2.1, p[1]]} rotation={[0, r, 0]} scale={s}>
      {/* cloak */}
      <mesh position={[0, 0.7, 0]}>
        <coneGeometry args={[0.38, 1.45, 10, 1, true]} />
        <meshStandardMaterial color="#07040f" emissive="#2e1065" emissiveIntensity={0.5} side={2} />
      </mesh>
      {/* shoulders */}
      <mesh position={[0, 1.33, 0]} scale={[1.25, 0.55, 0.85]}>
        <sphereGeometry args={[0.21, 16, 12]} />
        <meshStandardMaterial color="#0b0718" emissive="#3b0764" emissiveIntensity={0.4} />
      </mesh>
      {/* helmet */}
      <mesh position={[0, 1.56, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#0a0614" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.72, -0.02]} rotation={[-0.3, 0, 0]}>
        <coneGeometry args={[0.04, 0.18, 6]} />
        <meshStandardMaterial color="#0a0614" />
      </mesh>
      {/* glowing eyes */}
      {[-0.05, 0.05].map((x) => (
        <mesh key={x} position={[x, 1.58, 0.13]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#7dd3fc" toneMapped={false} />
        </mesh>
      ))}
      {/* aura */}
      <Sparkles count={18} scale={[0.9, 1.9, 0.9]} position={[0, 0.9, 0]} size={4} speed={0.6} color="#8b5cf6" />
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.55, 32]} />
        <meshBasicMaterial color="#6d28d9" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function ShadowArmy() {
  return (
    <group>
      {SOLDIERS.map((s, i) => (
        <Soldier key={i} {...s} />
      ))}
    </group>
  );
}
