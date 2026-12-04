import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor, useTexture } from "@react-three/drei";
import type { Group } from "three";
import { projects } from "../data/portfolio";
import { setState, useStore } from "../state";
import { ROOM } from "./Room";

const W = 1.2;
const H = 0.69;
// Four frames per row, positioned along the right wall (z, y).
const COLUMNS = [-2.35, -0.85, 0.65, 2.15];
const FIRST_ROW_Y = 2.75;
const ROW_GAP = 1;

function Frame({ index, z, y }: { index: number; z: number; y: number }) {
  const project = projects[index];
  const tex = useTexture(project.image);
  const shadow = useStore((s) => s.shadow);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.exp(-dt * 10);
    const targetX = ROOM.rightX - 0.06 - (hovered ? 0.12 : 0);
    g.position.x += (targetX - g.position.x) * k;
    const s = hovered ? 1.06 : 1;
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k);
  });
  const glow = shadow ? "#8b5cf6" : hovered ? "#ec4899" : "#6366f1";
  return (
    <group
      ref={ref}
      position={[ROOM.rightX - 0.06, y, z]}
      rotation={[0, -Math.PI / 2, 0]}
      onClick={(e) => { e.stopPropagation(); setState({ project: index }); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[W + 0.08, H + 0.08, 0.03]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={hovered ? 2.2 : 0.9} />
      </mesh>
      <mesh position={[0, 0, 0.002]}>
        <boxGeometry args={[W + 0.03, H + 0.03, 0.02]} />
        <meshStandardMaterial color="#08080e" />
      </mesh>
      <mesh position={[0, 0, 0.014]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function ProjectWall() {
  return (
    <group>
      {projects.map((_, i) => (
        <Frame
          key={i}
          index={i}
          z={COLUMNS[i % COLUMNS.length]}
          y={FIRST_ROW_Y - Math.floor(i / COLUMNS.length) * ROW_GAP}
        />
      ))}
    </group>
  );
}
