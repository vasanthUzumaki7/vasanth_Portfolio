import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor, useTexture } from "@react-three/drei";
import type { Group, MeshStandardMaterial } from "three";
import { profile } from "../data/portfolio";
import { setState, useStore } from "../state";
import { createMonitor, experienceBoard } from "./canvasTextures";

type V3 = [number, number, number];

export const ROOM = { w: 8.4, d: 6.4, h: 4.2, backZ: -3.4, leftX: -4.2, rightX: 4.2, frontZ: 3 };

function Box({ args, position, color, rotation, emissive, emissiveIntensity = 0, roughness = 0.75, metalness = 0 }: {
  args: V3; position: V3; color: string; rotation?: V3; emissive?: string; emissiveIntensity?: number; roughness?: number; metalness?: number;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} emissive={emissive ?? "#000"} emissiveIntensity={emissiveIntensity} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

/* ---------- Shell: floor, walls with window opening, LED strips ---------- */
function Shell({ shadow }: { shadow: boolean }) {
  const { w, h, backZ, leftX, rightX, frontZ } = ROOM;
  const wall = shadow ? "#120c22" : "#1b1d33";
  const side = shadow ? "#0f0a1d" : "#171a2e";
  const led = shadow ? "#8b5cf6" : "#6366f1";
  const led2 = shadow ? "#38bdf8" : "#ec4899";
  // Window on the left wall: z from -2.3 to -0.1, y from 1.4 to 3.2
  const win = { z0: -2.3, z1: -0.1, y0: 1.4, y1: 3.2 };
  const depth = frontZ - backZ;
  const t = 0.16;
  return (
    <group>
      {/* floor */}
      <Box args={[w + t * 2, 0.2, depth + t]} position={[0, -0.1, (frontZ + backZ) / 2 - t / 2]} color={shadow ? "#140d22" : "#2a2232"} roughness={0.9} />
      {/* floor planks */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[leftX + 0.35 + i * 0.7, 0.002, (frontZ + backZ) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.012, depth]} />
          <meshBasicMaterial color="#000" transparent opacity={0.25} />
        </mesh>
      ))}
      {/* back wall */}
      <Box args={[w + t * 2, h, t]} position={[0, h / 2, backZ - t / 2]} color={wall} />
      {/* right wall */}
      <Box args={[t, h, depth]} position={[rightX + t / 2, h / 2, (frontZ + backZ) / 2]} color={side} />
      {/* left wall, built around the window hole */}
      <Box args={[t, h, win.z0 - backZ]} position={[leftX - t / 2, h / 2, (backZ + win.z0) / 2]} color={side} />
      <Box args={[t, h, frontZ - win.z1]} position={[leftX - t / 2, h / 2, (win.z1 + frontZ) / 2]} color={side} />
      <Box args={[t, win.y0, win.z1 - win.z0]} position={[leftX - t / 2, win.y0 / 2, (win.z0 + win.z1) / 2]} color={side} />
      <Box args={[t, h - win.y1, win.z1 - win.z0]} position={[leftX - t / 2, (h + win.y1) / 2, (win.z0 + win.z1) / 2]} color={side} />
      {/* window frame */}
      {[
        { a: [0.12, 0.08, win.z1 - win.z0 + 0.16] as V3, p: [leftX + 0.02, win.y0, (win.z0 + win.z1) / 2] as V3 },
        { a: [0.12, 0.08, win.z1 - win.z0 + 0.16] as V3, p: [leftX + 0.02, win.y1, (win.z0 + win.z1) / 2] as V3 },
        { a: [0.12, win.y1 - win.y0, 0.08] as V3, p: [leftX + 0.02, (win.y0 + win.y1) / 2, win.z0] as V3 },
        { a: [0.12, win.y1 - win.y0, 0.08] as V3, p: [leftX + 0.02, (win.y0 + win.y1) / 2, win.z1] as V3 },
        { a: [0.08, win.y1 - win.y0, 0.05] as V3, p: [leftX + 0.02, (win.y0 + win.y1) / 2, (win.z0 + win.z1) / 2] as V3 },
      ].map((f, i) => <Box key={i} args={f.a} position={f.p} color="#0b0b14" roughness={0.4} />)}
      {/* window sill */}
      <Box args={[0.35, 0.06, win.z1 - win.z0 + 0.3]} position={[leftX + 0.12, win.y0 - 0.03, (win.z0 + win.z1) / 2]} color="#3b2c33" />

      {/* LED strips */}
      <Box args={[w, 0.035, 0.035]} position={[0, h - 0.12, backZ + 0.03]} color={led} emissive={led} emissiveIntensity={3} />
      <Box args={[w, 0.03, 0.03]} position={[0, 0.06, backZ + 0.03]} color={led2} emissive={led2} emissiveIntensity={2.5} />
      <Box args={[0.035, 0.035, depth]} position={[rightX - 0.03, h - 0.12, (frontZ + backZ) / 2]} color={led} emissive={led} emissiveIntensity={3} />
      {/* floor edge glow (diorama base) */}
      <Box args={[w + 0.32, 0.03, 0.03]} position={[0, -0.2, frontZ]} color={led2} emissive={led2} emissiveIntensity={2} />

      {/* rug */}
      <mesh position={[0, 0.006, -1.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.7, 48]} />
        <meshStandardMaterial color={shadow ? "#1e1240" : "#2b2d5a"} roughness={1} />
      </mesh>
      <mesh position={[0, 0.008, -1.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.56, 64]} />
        <meshBasicMaterial color={led} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

/* ---------- Desk + props ---------- */
function Desk({ shadow }: { shadow: boolean }) {
  const wood = "#6b4a3a";
  const dark = "#15151f";
  return (
    <group position={[0, 0, -2.65]}>
      <Box args={[2.8, 0.07, 1.05]} position={[0, 0.78, 0]} color={wood} roughness={0.6} />
      {([[-1.32, -0.45], [1.32, -0.45], [-1.32, 0.45], [1.32, 0.45]] as const).map(([x, z], i) => (
        <Box key={i} args={[0.06, 0.76, 0.06]} position={[x, 0.38, z]} color={dark} metalness={0.6} roughness={0.3} />
      ))}
      {/* drawer unit */}
      <Box args={[0.55, 0.62, 0.9]} position={[1.0, 0.36, 0]} color="#22202e" />
      <Box args={[0.2, 0.025, 0.02]} position={[1.0, 0.52, 0.46]} color="#888" metalness={0.8} />
      <Box args={[0.2, 0.025, 0.02]} position={[1.0, 0.25, 0.46]} color="#888" metalness={0.8} />

      {/* keyboard */}
      <Box args={[0.78, 0.03, 0.24]} position={[0, 0.83, 0.22]} color="#1c1c28" />
      <mesh position={[0, 0.847, 0.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.74, 0.2]} />
        <meshStandardMaterial color={shadow ? "#8b5cf6" : "#6366f1"} emissive={shadow ? "#8b5cf6" : "#ec4899"} emissiveIntensity={0.35} transparent opacity={0.5} />
      </mesh>
      {/* mouse + pad */}
      <Box args={[0.36, 0.005, 0.28]} position={[0.62, 0.818, 0.22]} color="#0f0f18" />
      <mesh position={[0.62, 0.84, 0.22]} scale={[0.06, 0.03, 0.09]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#d4d4dc" roughness={0.3} />
      </mesh>
      {/* mug */}
      <group position={[1.0, 0.815, 0.05]}>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.06, 0.055, 0.16, 20]} />
          <meshStandardMaterial color={shadow ? "#4c1d95" : "#ec4899"} roughness={0.4} />
        </mesh>
        <mesh position={[0.07, 0.085, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.035, 0.01, 8, 16]} />
          <meshStandardMaterial color={shadow ? "#4c1d95" : "#ec4899"} />
        </mesh>
      </group>
      {/* books stack */}
      <Box args={[0.34, 0.05, 0.25]} position={[-0.95, 0.84, 0.25]} color="#3b82f6" />
      <Box args={[0.3, 0.05, 0.23]} position={[-0.93, 0.89, 0.25]} color="#f59e0b" rotation={[0, 0.2, 0]} />
      <Lamp shadow={shadow} />
      <Monitor shadow={shadow} />
    </group>
  );
}

function Lamp({ shadow }: { shadow: boolean }) {
  return (
    <group position={[-1.05, 0.815, -0.25]}>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.04, 24]} />
        <meshStandardMaterial color="#1f1f2b" metalness={0.6} roughness={0.3} />
      </mesh>
      <Box args={[0.025, 0.55, 0.025]} position={[0.05, 0.3, 0]} rotation={[0, 0, -0.2]} color="#2a2a38" metalness={0.6} />
      <Box args={[0.025, 0.35, 0.025]} position={[0.2, 0.62, 0.05]} rotation={[0.3, 0, -1.1]} color="#2a2a38" metalness={0.6} />
      <mesh position={[0.36, 0.62, 0.1]} rotation={[0.2, 0, -0.5]}>
        <coneGeometry args={[0.11, 0.18, 24, 1, true]} />
        <meshStandardMaterial color="#2a2a38" side={2} metalness={0.5} />
      </mesh>
      <mesh position={[0.38, 0.57, 0.11]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color={shadow ? "#a78bfa" : "#ffd29a"} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Monitor({ shadow }: { shadow: boolean }) {
  const monitor = useMemo(() => createMonitor(), []);
  const last = useRef(0);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (t - last.current > 0.045) {
      last.current = t;
      monitor.draw(t, shadow);
    }
  });
  return (
    <group position={[0, 0.815, -0.3]}>
      <Box args={[0.36, 0.02, 0.22]} position={[0, 0.01, 0]} color="#16161f" metalness={0.7} roughness={0.3} />
      <Box args={[0.06, 0.4, 0.04]} position={[0, 0.2, -0.03]} color="#16161f" metalness={0.7} roughness={0.3} />
      <Box args={[1.44, 0.84, 0.05]} position={[0, 0.58, 0]} color="#0a0a10" roughness={0.3} />
      <mesh position={[0, 0.585, 0.027]}>
        <planeGeometry args={[1.36, 0.765]} />
        <meshBasicMaterial map={monitor.texture} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0.6, 0.5]} intensity={2.2} distance={3.5} color={shadow ? "#7c3aed" : "#818cf8"} />
    </group>
  );
}

/* ---------- Chair ---------- */
function Chair({ shadow }: { shadow: boolean }) {
  const accent = shadow ? "#7c3aed" : "#6366f1";
  return (
    <group position={[-0.15, 0, -1.65]} rotation={[0, 0.35, 0]}>
      <Box args={[0.62, 0.1, 0.58]} position={[0, 0.5, 0]} color="#1a1a26" />
      <Box args={[0.6, 0.82, 0.09]} position={[0, 0.98, 0.3]} rotation={[-0.1, 0, 0]} color="#1a1a26" />
      <Box args={[0.08, 0.6, 0.095]} position={[0, 1.0, 0.31]} rotation={[-0.1, 0, 0]} color={accent} emissive={accent} emissiveIntensity={0.5} />
      <Box args={[0.06, 0.38, 0.06]} position={[0, 0.28, 0]} color="#2c2c3a" metalness={0.8} roughness={0.3} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Box key={i} args={[0.34, 0.04, 0.05]} position={[Math.cos((i / 5) * Math.PI * 2) * 0.17, 0.07, Math.sin((i / 5) * Math.PI * 2) * 0.17]} rotation={[0, -(i / 5) * Math.PI * 2, 0]} color="#2c2c3a" metalness={0.8} />
      ))}
      <Box args={[0.06, 0.06, 0.4]} position={[-0.33, 0.68, 0.02]} color="#2c2c3a" />
      <Box args={[0.06, 0.06, 0.4]} position={[0.33, 0.68, 0.02]} color="#2c2c3a" />
    </group>
  );
}

/* ---------- Wall shelf with the Shadow Monarch figurine (easter egg) ---------- */
function Shelf({ shadow }: { shadow: boolean }) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);
  const eyes = useRef<MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (eyes.current) eyes.current.emissiveIntensity = (shadow ? 6 : 2) + Math.sin(clock.elapsedTime * 3) * (shadow ? 2 : 0.8);
  });
  const books: { c: string; h: number; w: number }[] = [
    { c: "#6366f1", h: 0.36, w: 0.07 }, { c: "#ec4899", h: 0.32, w: 0.06 }, { c: "#f59e0b", h: 0.38, w: 0.08 },
    { c: "#22c55e", h: 0.3, w: 0.06 }, { c: "#38bdf8", h: 0.34, w: 0.07 }, { c: "#e2e8f0", h: 0.28, w: 0.05 },
  ];
  let x = -0.82;
  return (
    <group position={[0, 2.45, ROOM.backZ + 0.2]}>
      <Box args={[2.0, 0.06, 0.36]} position={[0, 0, 0]} color="#5b3f33" />
      {books.map((b, i) => {
        const bx = x + b.w / 2;
        x += b.w + 0.012;
        return <Box key={i} args={[b.w, b.h, 0.24]} position={[bx, 0.03 + b.h / 2, 0]} color={b.c} roughness={0.8} />;
      })}
      {/* leaning book */}
      <Box args={[0.06, 0.3, 0.22]} position={[-0.32, 0.17, 0]} rotation={[0, 0, -0.35]} color="#a855f7" />
      {/* small plant */}
      <mesh position={[0.82, 0.1, 0]}>
        <cylinderGeometry args={[0.07, 0.055, 0.14, 16]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[0.82, 0.23, 0]}>
        <icosahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial color="#2f7d4b" flatShading />
      </mesh>

      {/* figurine — click to toggle Shadow mode */}
      <group
        position={[0.32, 0.03, 0]}
        onClick={(e) => { e.stopPropagation(); setState({ shadow: !shadow }); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.12 : 1}
      >
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.11, 0.04, 6]} />
          <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <coneGeometry args={[0.085, 0.27, 8]} />
          <meshStandardMaterial color="#0b0814" roughness={0.6} emissive="#3b0764" emissiveIntensity={shadow ? 0.8 : 0.2} />
        </mesh>
        <mesh position={[0, 0.33, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#0b0814" />
        </mesh>
        {[-0.02, 0.02].map((ex) => (
          <mesh key={ex} position={[ex, 0.34, 0.048]}>
            <sphereGeometry args={[0.009, 8, 8]} />
            <meshStandardMaterial ref={ex < 0 ? eyes : undefined} color="#60a5fa" emissive="#3b82f6" emissiveIntensity={3} toneMapped={false} />
          </mesh>
        ))}
        {/* invisible bigger hit-area */}
        <mesh position={[0, 0.18, 0]} visible={false}>
          <boxGeometry args={[0.26, 0.42, 0.26]} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------- About: profile photo frame ---------- */
function PhotoFrame({ shadow }: { shadow: boolean }) {
  const tex = useTexture(profile.photo);
  const ring = shadow ? "#8b5cf6" : "#6366f1";
  return (
    <group position={[-2.45, 2.05, ROOM.backZ + 0.02]}>
      <Box args={[1.18, 1.18, 0.06]} position={[0, 0, 0.03]} color="#0d0d16" roughness={0.4} />
      <Box args={[1.24, 1.24, 0.04]} position={[0, 0, 0.0]} color={ring} emissive={ring} emissiveIntensity={1.4} />
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[1.02, 1.02]} />
        <meshStandardMaterial map={tex} roughness={0.5} />
      </mesh>
      {/* name plate */}
      <Box args={[0.7, 0.12, 0.03]} position={[0, -0.72, 0.03]} color="#c9a36a" metalness={0.8} roughness={0.25} />
    </group>
  );
}

/* ---------- Experience board ---------- */
function ExperienceBoard({ shadow }: { shadow: boolean }) {
  const fonts = useStore((s) => s.fontsReady);
  const tex = useMemo(() => experienceBoard(shadow), [shadow, fonts]);
  return (
    <group position={[2.45, 2.45, ROOM.backZ + 0.02]}>
      <Box args={[2.0, 1.25, 0.05]} position={[0, 0, 0.02]} color="#0b0b12" />
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[1.92, 1.163]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------- Floor plant + bean bag + speaker ---------- */
function Decor({ shadow }: { shadow: boolean }) {
  const leaves = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (leaves.current) leaves.current.rotation.z = Math.sin(clock.elapsedTime * 0.8) * 0.03;
  });
  return (
    <group>
      <group position={[3.6, 0, -2.85]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.24, 0.18, 0.5, 20]} />
          <meshStandardMaterial color="#e5e1da" roughness={0.8} />
        </mesh>
        <group ref={leaves} position={[0, 0.5, 0]}>
          {Array.from({ length: 9 }, (_, i) => {
            const a = (i / 9) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.cos(a) * 0.14, 0.38 + (i % 3) * 0.12, Math.sin(a) * 0.14]} rotation={[Math.sin(a) * 0.6, a, Math.cos(a) * 0.6]}>
                <coneGeometry args={[0.09, 0.8, 4]} />
                <meshStandardMaterial color={i % 2 ? "#2f7d4b" : "#3f9b5e"} flatShading />
              </mesh>
            );
          })}
        </group>
      </group>
      {/* bean bag */}
      <mesh position={[-3.3, 0.22, 2.2]} scale={[0.5, 0.3, 0.5]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={shadow ? "#2e1065" : "#6b2148"} roughness={0.95} />
      </mesh>
      {/* speaker */}
      <group position={[3.75, 0, 0.9]}>
        <Box args={[0.42, 1.0, 0.42]} position={[0, 0.5, 0]} color="#13131c" />
        {[0.72, 0.38].map((y, i) => (
          <mesh key={i} position={[-0.215, y, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <circleGeometry args={[i ? 0.14 : 0.08, 24]} />
            <meshStandardMaterial color="#2a2a3a" metalness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function Room() {
  const shadow = useStore((s) => s.shadow);
  return (
    <group>
      <Shell shadow={shadow} />
      <Desk shadow={shadow} />
      <Chair shadow={shadow} />
      <Shelf shadow={shadow} />
      <PhotoFrame shadow={shadow} />
      <ExperienceBoard shadow={shadow} />
      <Decor shadow={shadow} />
    </group>
  );
}
