import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, Line, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

/** Shared studio lighting: soft area lights reflected in the devices (no network needed). */
export function Studio({ tint = "#ffffff" }: { tint?: string }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <pointLight position={[-4, 2, 3]} intensity={18} color={tint} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} color={tint} position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={1.5} position={[0, -3, 3]} scale={3} />
      </Environment>
    </>
  );
}

/** Tilts its children toward the pointer with a soft spring, plus an optional idle sway. */
export function PointerTilt({
  children,
  strength = 0.35,
  baseY = 0,
  baseX = 0,
}: {
  children: React.ReactNode;
  strength?: number;
  baseY?: number;
  baseX?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = baseY + state.pointer.x * strength + Math.sin(t * 0.4) * 0.06;
    const targetX = baseX - state.pointer.y * strength * 0.6;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, dt);
  });
  return <group ref={ref}>{children}</group>;
}

function useScreen(url: string) {
  const tex = useTexture(url);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  }, [tex]);
  return tex;
}

/** Cover-fit a texture onto a plane of the given aspect, anchored to the top. */
function useCoverTop(tex: THREE.Texture, planeAspect: number) {
  return useMemo(() => {
    const t = tex.clone();
    const img = tex.image as { width: number; height: number } | undefined;
    if (img) {
      const imgAspect = img.width / img.height;
      if (imgAspect > planeAspect) {
        t.repeat.set(planeAspect / imgAspect, 1);
        t.offset.set((1 - t.repeat.x) / 2, 0);
      } else {
        t.repeat.set(1, imgAspect / planeAspect);
        t.offset.set(0, 1 - t.repeat.y);
      }
    }
    t.needsUpdate = true;
    return t;
  }, [tex, planeAspect]);
}

function Screen({ url, width, height }: { url: string; width: number; height: number }) {
  const tex = useCoverTop(useScreen(url), width / height);
  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

/** A laptop built from rounded boxes. `screens` cycles if more than one. */
export function Laptop({ screens, tilt = 0.26, interval = 2600 }: { screens: string[]; tilt?: number; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (screens.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % screens.length), interval);
    return () => clearInterval(id);
  }, [screens.length, interval]);

  const W = 3.4;
  const D = 2.3;
  const SW = 3.14;
  const SH = 1.96;
  return (
    <group position={[0, -0.75, 0]}>
      {/* base */}
      <RoundedBox args={[W, 0.11, D]} radius={0.05} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color="#d9dbe0" metalness={0.7} roughness={0.28} />
      </RoundedBox>
      {/* keyboard well + trackpad */}
      <mesh position={[0, 0.057, -0.25]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[W * 0.86, D * 0.42]} />
        <meshStandardMaterial color="#1a1b1e" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.057, 0.72]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.15, 0.62]} />
        <meshStandardMaterial color="#b9bbc1" metalness={0.6} roughness={0.25} />
      </mesh>
      {/* lid, hinged at the back edge */}
      <group position={[0, 0.05, -D / 2 + 0.02]} rotation-x={-tilt}>
        <group position={[0, 1.13, 0]}>
          <RoundedBox args={[W, 2.26, 0.07]} radius={0.05} smoothness={4}>
            <meshStandardMaterial color="#d9dbe0" metalness={0.7} roughness={0.28} />
          </RoundedBox>
          <mesh position={[0, 0, 0.037]}>
            <planeGeometry args={[W - 0.08, 2.18]} />
            <meshStandardMaterial color="#050505" roughness={0.2} metalness={0.2} />
          </mesh>
          <group position={[0, 0.02, 0.04]}>
            <Screen key={screens[i]} url={screens[i]} width={SW} height={SH} />
          </group>
        </group>
      </group>
    </group>
  );
}

export function Phone({ screen }: { screen: string }) {
  const W = 1.12;
  const H = 2.3;
  return (
    <group>
      <RoundedBox args={[W, H, 0.12]} radius={0.14} smoothness={6}>
        <meshStandardMaterial color="#202226" metalness={0.9} roughness={0.25} />
      </RoundedBox>
      <group position={[0, 0, 0.062]}>
        <Screen url={screen} width={W - 0.1} height={H - 0.12} />
      </group>
      {/* dynamic island */}
      <mesh position={[0, H / 2 - 0.16, 0.064]}>
        <capsuleGeometry args={[0.035, 0.2, 4, 12]} />
        <meshBasicMaterial color="#000" />
      </mesh>
    </group>
  );
}

const FLOW = [
  { label: "Contact form", pos: [-2.4, 0.9, 0] },
  { label: "Webhook", pos: [-1.1, -0.5, 0.4] },
  { label: "Google Sheets", pos: [0.3, 0.75, -0.2] },
  { label: "AI draft", pos: [1.4, -0.7, 0.3] },
  { label: "Email to Micha", pos: [2.5, 0.55, 0] },
] as const;

/** The portfolio inquiry automation as a 3D node graph with pulses flowing through it. */
export function Flow({ accent = "#ff6a2b" }: { accent?: string }) {
  const pulses = useRef<THREE.Mesh[]>([]);
  const points = useMemo(() => FLOW.map((n) => new THREE.Vector3(...n.pos)), []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const linePts = useMemo(() => curve.getPoints(120), [curve]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    pulses.current.forEach((m, i) => {
      if (!m) return;
      const u = (t * 0.18 + i / 3) % 1;
      m.position.copy(curve.getPointAt(u));
    });
  });

  return (
    <group>
      <Line points={linePts} color="#ffffff" transparent opacity={0.35} lineWidth={1.5} dashed dashSize={0.12} gapSize={0.08} />
      {FLOW.map((n, i) => (
        <Float key={n.label} speed={1.4} rotationIntensity={0.6} floatIntensity={0.4}>
          <group position={n.pos as unknown as THREE.Vector3Tuple}>
            <RoundedBox args={[0.62, 0.62, 0.62]} radius={0.14} smoothness={4} rotation={[0.4, 0.6 + i, 0]}>
              <meshPhysicalMaterial
                color={i === FLOW.length - 1 ? accent : "#e9e7e2"}
                metalness={0.1}
                roughness={0.15}
                clearcoat={1}
              />
            </RoundedBox>
            <Html center position={[0, -0.62, 0]} className="pointer-events-none select-none" zIndexRange={[10, 0]}>
              <span className="whitespace-nowrap rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
                {String(i + 1).padStart(2, "0")} {n.label}
              </span>
            </Html>
          </group>
        </Float>
      ))}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { if (m) pulses.current[i] = m; }}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
