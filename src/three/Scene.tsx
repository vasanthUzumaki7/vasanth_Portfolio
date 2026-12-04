import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Color, Fog, Vector3, type AmbientLight, type HemisphereLight, type PerspectiveCamera, type PointLight } from "three";
import { getState, pointer, scroll } from "../state";
import Room from "./Room";
import ProjectWall from "./ProjectWall";
import SkillOrb from "./SkillOrb";
import Outside from "./Outside";
import ShadowArmy from "./ShadowArmy";

type V3 = [number, number, number];
/** One camera stop per page section (same order as `sections` in data/portfolio.ts). */
const STOPS: { pos: V3; look: V3; mobilePos?: V3; mobileLook?: V3 }[] = [
  // 0 hero — whole room as a floating diorama, pushed right of the intro text
  { pos: [1.6, 4.4, 10.2], look: [-3.4, 1.5, -0.6], mobilePos: [0.4, 5.6, 13.5], mobileLook: [0.2, 3.6, -0.6] },
  // 1 about — photo frame on the back wall
  { pos: [-0.9, 2.2, 1.0], look: [-0.6, 1.95, -3.4], mobilePos: [-2.4, 2.4, 1.4], mobileLook: [-2.45, 1.7, -3.4] },
  // 2 skills — skill orb near the window
  { pos: [0.6, 2.2, 3.8], look: [-3.8, 1.7, 0.1], mobilePos: [-1.5, 2.1, 4.6], mobileLook: [-2.35, 1.4, 1.0] },
  // 3 experience — journey board
  { pos: [1.4, 2.3, 0.2], look: [2.95, 2.25, -3.4], mobilePos: [2.45, 2.2, 0.7], mobileLook: [2.45, 2.0, -3.4] },
  // 4 projects — gallery on the right wall
  { pos: [0.2, 2.3, 1.8], look: [4.2, 2.2, -2.6], mobilePos: [-1.6, 2.4, -0.9], mobileLook: [4.2, 1.9, -0.9] },
  // 5 contact — out of the window into the night
  { pos: [-2.7, 2.4, -1.0], look: [-8, 2.9, -0.8], mobilePos: [-2.6, 2.4, -0.8], mobileLook: [-8, 2.7, -1.2] },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

function CameraRig() {
  const { camera, size } = useThree();
  const look = useRef(new Vector3(...STOPS[0].look));
  const vPos = useMemo(() => new Vector3(), []);
  const vLook = useMemo(() => new Vector3(), []);
  const a = useMemo(() => new Vector3(), []);
  const b = useMemo(() => new Vector3(), []);
  const first = useRef(true);

  useFrame((_, dt) => {
    const mobile = size.width / size.height < 0.85;
    const cam = camera as PerspectiveCamera;
    const fov = mobile ? 62 : 42;
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }

    const p = Math.min(Math.max(scroll.progress, 0), STOPS.length - 1);
    const i = Math.min(Math.floor(p), STOPS.length - 2);
    const t = smooth(p - i);
    const s0 = STOPS[i];
    const s1 = STOPS[i + 1];
    vPos.lerpVectors(a.set(...(mobile ? s0.mobilePos ?? s0.pos : s0.pos)), b.set(...(mobile ? s1.mobilePos ?? s1.pos : s1.pos)), t);
    vLook.lerpVectors(a.set(...(mobile ? s0.mobileLook ?? s0.look : s0.look)), b.set(...(mobile ? s1.mobileLook ?? s1.look : s1.look)), t);
    // subtle mouse parallax
    vPos.x += pointer.x * 0.3;
    vPos.y += pointer.y * 0.18;

    if (first.current) {
      camera.position.copy(vPos);
      look.current.copy(vLook);
      first.current = false;
    }
    const k = 1 - Math.exp(-dt * 3.2);
    camera.position.lerp(vPos, k);
    look.current.lerp(vLook, k);
    camera.lookAt(look.current);
  });
  return null;
}

const NORMAL = { bg: "#070814", ambient: "#8088c8", hemiSky: "#6366f1", hemiGround: "#ec4899", lamp: "#ffb46b", fill: "#ec4899" };
const SHADOW = { bg: "#04020b", ambient: "#5b4b9a", hemiSky: "#7c3aed", hemiGround: "#0ea5e9", lamp: "#8b5cf6", fill: "#38bdf8" };

function Lights() {
  const { scene } = useThree();
  const ambient = useRef<AmbientLight>(null);
  const hemi = useRef<HemisphereLight>(null);
  const lamp = useRef<PointLight>(null);
  const fill = useRef<PointLight>(null);
  const c = useMemo(() => new Color(), []);

  useFrame(({ clock }, dt) => {
    const th = getState().shadow ? SHADOW : NORMAL;
    const k = Math.min(1, dt * 2.5);
    const bg = scene.background as Color | null;
    if (bg) bg.lerp(c.set(th.bg), k);
    if (scene.fog) (scene.fog as Fog).color.lerp(c.set(th.bg), k);
    ambient.current?.color.lerp(c.set(th.ambient), k);
    hemi.current?.color.lerp(c.set(th.hemiSky), k);
    hemi.current?.groundColor.lerp(c.set(th.hemiGround), k);
    lamp.current?.color.lerp(c.set(th.lamp), k);
    fill.current?.color.lerp(c.set(th.fill), k);
    if (lamp.current) lamp.current.intensity = 5 + Math.sin(clock.elapsedTime * 3) * 0.08;
  });

  return (
    <>
      <ambientLight ref={ambient} intensity={0.55} />
      <hemisphereLight ref={hemi} intensity={0.55} />
      {/* desk lamp */}
      <pointLight ref={lamp} position={[-0.7, 1.4, -2.75]} intensity={5} distance={5} decay={1.6} />
      {/* cool accent light from the front-right */}
      <pointLight ref={fill} position={[3, 3.6, 2]} intensity={6} distance={9} decay={1.5} />
      {/* soft moonlight through the window */}
      <directionalLight position={[-10, 6, -3]} intensity={0.7} color="#a5b4fc" />
    </>
  );
}

export default function Scene() {
  const initial = getState().shadow ? SHADOW.bg : NORMAL.bg;
  return (
    <Canvas
      className="scene-canvas"
      camera={{ fov: 42, near: 0.1, far: 200, position: STOPS[0].pos }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={[initial]} />
      <fog attach="fog" args={[initial, 16, 80]} />
      <CameraRig />
      <Lights />
      <Suspense fallback={null}>
        <Room />
        <ProjectWall />
        <SkillOrb />
        <Outside />
        <ShadowArmy />
      </Suspense>
    </Canvas>
  );
}
