import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { PROJECTS, type SectionId } from "../data/portfolio";
import profile from "../assets/profile.webp";
import { Bookshelf, Controller, Desk, Hotspot, Laptop, Phone, PhotoFrame, Shell, Snacks } from "./parts";

type Props = {
  night: boolean;
  active: SectionId | null;
  onSelect: (id: SectionId) => void;
  onReady: () => void;
  compact: boolean;
};

const HOME = { pos: new THREE.Vector3(11, 8, 11), target: new THREE.Vector3(-0.3, 1.5, -1) };
const HOME_COMPACT = { pos: new THREE.Vector3(8.5, 9.5, 11.5), target: new THREE.Vector3(0.2, 1.6, -2.6) };

/** Where the camera goes for each object. On desktop the panel covers the right side, so the target is nudged right. */
const SHOTS: Record<SectionId, { pos: [number, number, number]; target: [number, number, number] }> = {
  projects: { pos: [1.9, 4.3, 0.4], target: [1.5, 1.8, -4.0] },
  about: { pos: [2.2, 3.9, 1.8], target: [2.2, 3.3, -5] },
  skills: { pos: [1.4, 3.0, 4.4], target: [-2.6, 1.8, 0.8] },
  quests: { pos: [0.4, 4.2, 0.2], target: [0.4, 1.6, -3.8] },
  contact: { pos: [3.2, 4.2, 0.0], target: [3.0, 1.55, -3.8] },
  fun: { pos: [2.9, 4.0, -0.2], target: [2.7, 1.7, -4.5] },
};

function CameraRig({ active, compact }: { active: SectionId | null; compact: boolean }) {
  const { camera, controls } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: OrbitControlsImpl | null };
  const moving = useRef(true);
  const goal = useRef({ pos: (compact ? HOME_COMPACT : HOME).pos.clone(), target: (compact ? HOME_COMPACT : HOME).target.clone() });

  useEffect(() => {
    if (active) {
      const s = SHOTS[active];
      const t = new THREE.Vector3(...s.target);
      const pos = new THREE.Vector3(...s.pos);
      if (compact) {
        // phones: panel is a bottom sheet, so centre the object and look from a bit higher
        t.x -= 1.1;
        pos.x -= 1.1;
        t.y -= 0.9;
        pos.y += 1.2;
      }
      goal.current = { pos, target: t };
    } else {
      const h = compact ? HOME_COMPACT : HOME;
      goal.current = { pos: h.pos.clone(), target: h.target.clone() };
    }
    moving.current = true;
  }, [active, compact]);

  useFrame((_, dt) => {
    if (!moving.current || !controls) return;
    const k = 1 - Math.exp(-3.2 * dt);
    camera.position.lerp(goal.current.pos, k);
    controls.target.lerp(goal.current.target, k);
    controls.update();
    if (camera.position.distanceTo(goal.current.pos) < 0.02 && controls.target.distanceTo(goal.current.target) < 0.02) {
      moving.current = false;
    }
  });
  return null;
}

function Lights({ night }: { night: boolean }) {
  return (
    <>
      <ambientLight intensity={night ? 0.18 : 0.55} color={night ? "#7c8cff" : "#ffffff"} />
      <hemisphereLight args={[night ? "#2a3570" : "#fff4e0", night ? "#120d0a" : "#b58a5d", night ? 0.25 : 0.6]} />
      <directionalLight
        position={night ? [-8, 7, -1] : [-7, 9, 4]}
        intensity={night ? 0.45 : 2.2}
        color={night ? "#8fa2ff" : "#ffe7c2"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0005}
      />
      {/* screen glow at night */}
      <pointLight position={[0.3, 2.1, -3.6]} intensity={night ? 4 : 0} distance={4} color="#9fd0ff" />
    </>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

export default function Scene({ night, active, onSelect, onReady, compact }: Props) {
  const screens = PROJECTS.filter((p) => p.device === "laptop").map((p) => p.image);
  const hp = { onSelect, active };

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: (compact ? HOME_COMPACT : HOME).pos.toArray(), fov: compact ? 40 : 32, near: 0.1, far: 100 }}
      gl={{ antialias: true }}
      onPointerMissed={() => undefined}
    >
      <color attach="background" args={[night ? "#0b0e1c" : "#f6e7d3"]} />
      <Lights night={night} />
      <OrbitControls
        makeDefault
        enabled={!active}
        enablePan={false}
        enableDamping
        target={(compact ? HOME_COMPACT : HOME).target.toArray()}
        minPolarAngle={0.55}
        maxPolarAngle={1.3}
        minAzimuthAngle={-0.15}
        maxAzimuthAngle={1.65}
        minDistance={6}
        maxDistance={26}
      />
      <CameraRig active={active} compact={compact} />

      <Suspense fallback={null}>
        <Shell night={night} />
        <Desk />

        <Hotspot id="projects" label="Projects" pinY={1.25} position={[0.35, 1.585, -4.05]} {...hp}>
          <Laptop screens={screens} />
        </Hotspot>

        <Hotspot id="contact" label="Contact" pinY={0.45} position={[1.75, 1.58, -3.7]} rotation-y={-0.35} {...hp}>
          <Phone />
        </Hotspot>

        <Hotspot id="quests" label="Services" pinY={0.5} position={[-0.75, 1.64, -3.65]} {...hp}>
          <Controller />
        </Hotspot>

        <Hotspot id="fun" label="Fun facts" pinY={1.05} position={[1.55, 1.56, -4.55]} {...hp}>
          <Snacks />
        </Hotspot>

        <Hotspot id="about" label="About me" pinY={1.1} position={[1.1, 3.45, -4.95]} {...hp}>
          <PhotoFrame photo={profile} />
        </Hotspot>

        <Hotspot id="skills" label="Skills & experience" pinY={3.75} position={[-4.6, 0, 0.6]} {...hp}>
          <Bookshelf />
        </Hotspot>

        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
