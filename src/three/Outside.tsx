import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles, Stars } from "@react-three/drei";
import { CanvasTexture, SRGBColorSpace, type Group } from "three";
import { scroll, useStore } from "../state";

/** Lit-window texture for the city buildings */
function useWindowTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 128;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#0a0b16";
    ctx.fillRect(0, 0, 64, 128);
    for (let y = 4; y < 128; y += 10) {
      for (let x = 4; x < 64; x += 10) {
        if (Math.random() < 0.32) {
          ctx.fillStyle = Math.random() < 0.7 ? "#fcd34d" : "#a5b4fc";
          ctx.fillRect(x, y, 5, 6);
        }
      }
    }
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);
}

export default function Outside() {
  const shadow = useStore((s) => s.shadow);
  const tex = useWindowTexture();
  const stars = useRef<Group>(null);
  const city = useRef<Group>(null);
  useFrame((_, dt) => {
    if (stars.current) stars.current.rotation.y += dt * 0.006;
    // the skyline only makes sense when looking out of the window
    if (city.current) city.current.visible = scroll.progress > 3.6;
  });

  const buildings = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        z: -14 + i * 1.8 + (i % 3) * 0.3,
        x: -20 - (i % 4) * 2,
        h: 3 + ((i * 37) % 7),
        w: 1.6 + (i % 3) * 0.5,
      })),
    [],
  );

  return (
    <group>
      <group ref={stars}>
        <Stars radius={60} depth={40} count={3500} factor={3.2} saturation={0} fade speed={0.6} />
      </group>
      {/* moon, framed by the window */}
      <mesh position={[-26, 9, -6.5]}>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshBasicMaterial color={shadow ? "#c4b5fd" : "#fef3c7"} toneMapped={false} />
      </mesh>
      <mesh position={[-26.5, 9, -6.5]}>
        <sphereGeometry args={[3.4, 32, 32]} />
        <meshBasicMaterial color={shadow ? "#7c3aed" : "#fde68a"} transparent opacity={0.12} />
      </mesh>
      {/* city skyline below the window */}
      <group ref={city}>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2 - 6, b.z]}>
          <boxGeometry args={[b.w, b.h, b.w]} />
          <meshBasicMaterial map={tex} color={shadow ? "#8b7cf6" : "#ffffff"} />
        </mesh>
      ))}
      </group>
      {/* floating dust in the room */}
      <Sparkles count={60} scale={[8, 4, 6]} position={[0, 2, -0.2]} size={2} speed={0.25} opacity={0.5} color={shadow ? "#a78bfa" : "#c7d2fe"} />
    </group>
  );
}
