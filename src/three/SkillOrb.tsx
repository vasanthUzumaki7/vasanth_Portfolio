import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useCursor } from "@react-three/drei";
import { Vector3, type Group } from "three";
import { skills } from "../data/portfolio";
import { useStore } from "../state";
import { skillBadge } from "./canvasTextures";

export const ORB_CENTER: [number, number, number] = [-2.35, 1.75, 1.0];
const R = 0.95;

export default function SkillOrb() {
  const shadow = useStore((s) => s.shadow);
  const fonts = useStore((s) => s.fontsReady);
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  useCursor(hovered !== null);

  // Evenly spread points on a sphere (Fibonacci lattice)
  const points = useMemo(() => {
    const n = skills.length;
    return skills.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      return new Vector3(Math.cos(theta) * r * R, y * R, Math.sin(theta) * r * R);
    });
  }, []);
  const textures = useMemo(() => skills.map((s) => skillBadge(s, shadow)), [shadow, fonts]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const speed = hovered !== null ? 0.05 : 0.3;
    g.rotation.y += dt * speed;
    g.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <group position={ORB_CENTER}>
      {/* core */}
      <mesh>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color={shadow ? "#1e0b3d" : "#1e1b4b"} emissive={shadow ? "#7c3aed" : "#6366f1"} emissiveIntensity={0.6} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshBasicMaterial color={shadow ? "#a78bfa" : "#ec4899"} toneMapped={false} />
      </mesh>
      <pointLight intensity={1.2} distance={3} color={shadow ? "#8b5cf6" : "#ec4899"} />
      <group ref={group}>
        {points.map((p, i) => (
          <sprite
            key={i}
            position={p}
            scale={hovered === i ? 0.5 : 0.36}
            onPointerOver={(e) => { e.stopPropagation(); setHovered(i); }}
            onPointerOut={() => setHovered((h) => (h === i ? null : h))}
          >
            <spriteMaterial map={textures[i]} transparent depthWrite={false} toneMapped={false} />
            {hovered === i && (
              <Html center position={[0, 0.42, 0]} className="skill-tip" zIndexRange={[20, 10]}>
                {skills[i].name} · {skills[i].level}%
              </Html>
            )}
          </sprite>
        ))}
      </group>
    </group>
  );
}
