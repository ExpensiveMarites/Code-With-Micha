import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html, RoundedBox, useCursor, useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { SectionId } from "../data/portfolio";
import { C, useCanvasTexture } from "./util";

type Place = { position?: [number, number, number]; rotation?: [number, number, number]; "rotation-y"?: number };

/* ---------------------------------------------------------------- helpers */

function coverTop(tex: THREE.Texture, planeAspect: number) {
  const t = tex.clone();
  const img = tex.image as { width: number; height: number } | undefined;
  if (img) {
    const a = img.width / img.height;
    if (a > planeAspect) {
      t.repeat.set(planeAspect / a, 1);
      t.offset.set((1 - t.repeat.x) / 2, 0);
    } else {
      t.repeat.set(1, a / planeAspect);
      t.offset.set(0, 1 - t.repeat.y);
    }
  }
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

/* ---------------------------------------------------------------- hotspot */

/** Makes a group clickable: lifts on hover, shows a label pin, opens a section on click. */
export function Hotspot({
  id,
  label,
  pinY,
  onSelect,
  active,
  children,
  ...props
}: {
  id: SectionId;
  label: string;
  pinY: number;
  onSelect: (id: SectionId) => void;
  active: SectionId | null;
  children: ReactNode;
} & Place) {
  const [hover, setHover] = useState(false);
  const inner = useRef<THREE.Group>(null);
  useCursor(hover);
  useFrame((_, dt) => {
    if (!inner.current) return;
    const lift = hover ? 0.08 : 0;
    inner.current.position.y = THREE.MathUtils.damp(inner.current.position.y, lift, 8, dt);
    const s = hover ? 1.04 : 1;
    inner.current.scale.setScalar(THREE.MathUtils.damp(inner.current.scale.x, s, 8, dt));
  });

  return (
    <group
      {...props}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(id);
      }}
    >
      <group ref={inner}>{children}</group>
      {!active && (
        <Html position={[0, pinY, 0]} center zIndexRange={[20, 0]} className="pointer-events-none select-none">
          <div className={`pin ${hover ? "pin-on" : ""}`}>
            <span className="pin-dot" />
            <span className="pin-label">{label}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

/* ---------------------------------------------------------------- room shell */

export function Shell({ night }: { night: boolean }) {
  const planks = useCanvasTexture(512, 512, (ctx) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? C.floor : C.floorDark;
      ctx.fillRect(0, i * 64, 512, 64);
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      ctx.fillRect(0, i * 64, 512, 2);
      ctx.fillRect(((i * 197) % 400) + 40, i * 64, 2, 64);
    }
  });
  planks.wrapS = planks.wrapT = THREE.RepeatWrapping;
  planks.repeat.set(2, 2);

  return (
    <group>
      {/* floor */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[10, 0.3, 10]} />
        <meshStandardMaterial map={planks} roughness={0.8} />
      </mesh>
      {/* walls */}
      <mesh position={[0, 3, -5.15]} receiveShadow>
        <boxGeometry args={[10.6, 6.3, 0.3]} />
        <meshStandardMaterial color={C.wall} roughness={0.95} />
      </mesh>
      <mesh position={[-5.15, 3, 0]} receiveShadow>
        <boxGeometry args={[0.3, 6.3, 10]} />
        <meshStandardMaterial color={C.wallSide} roughness={0.95} />
      </mesh>
      {/* skirting */}
      <mesh position={[0, 0.12, -4.98]}>
        <boxGeometry args={[10, 0.24, 0.05]} />
        <meshStandardMaterial color={C.ink} />
      </mesh>
      <mesh position={[-4.98, 0.12, 0]}>
        <boxGeometry args={[0.05, 0.24, 10]} />
        <meshStandardMaterial color={C.ink} />
      </mesh>
      {/* rug */}
      <mesh position={[0.6, 0.02, 0.2]} receiveShadow>
        <cylinderGeometry args={[2.7, 2.7, 0.04, 64]} />
        <meshStandardMaterial color={C.orange} roughness={1} />
      </mesh>
      <mesh position={[0.6, 0.045, 0.2]} receiveShadow>
        <cylinderGeometry args={[1.9, 1.9, 0.02, 64]} />
        <meshStandardMaterial color={C.yellow} roughness={1} />
      </mesh>
      <Window night={night} />
      <Poster />
      <Plant position={[-4.2, 0, 3.7]} />
      <Lamp night={night} position={[4.3, 0, -4.3]} />
    </group>
  );
}

function Window({ night }: { night: boolean }) {
  return (
    <group position={[-4.99, 3.4, -2.6]} rotation-y={Math.PI / 2}>
      <mesh>
        <boxGeometry args={[2.6, 2.2, 0.08]} />
        <meshStandardMaterial color={C.cream} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[2.3, 1.9]} />
        <meshBasicMaterial color={night ? "#151b3d" : "#8fd0ff"} toneMapped={false} />
      </mesh>
      {night ? (
        <mesh position={[0.6, 0.45, 0.05]}>
          <circleGeometry args={[0.22, 32]} />
          <meshBasicMaterial color="#fff6d6" toneMapped={false} />
        </mesh>
      ) : (
        <mesh position={[0.55, 0.4, 0.05]}>
          <circleGeometry args={[0.28, 32]} />
          <meshBasicMaterial color="#ffe27a" toneMapped={false} />
        </mesh>
      )}
      {/* mullions */}
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[0.07, 1.9, 0.03]} />
        <meshStandardMaterial color={C.cream} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[2.3, 0.07, 0.03]} />
        <meshStandardMaterial color={C.cream} />
      </mesh>
      {/* sill */}
      <mesh position={[0, -1.15, 0.18]}>
        <boxGeometry args={[2.8, 0.1, 0.4]} />
        <meshStandardMaterial color={C.cream} />
      </mesh>
    </group>
  );
}

function Poster() {
  const tex = useCanvasTexture(512, 700, (ctx) => {
    ctx.fillStyle = C.yellow;
    ctx.fillRect(0, 0, 512, 700);
    ctx.fillStyle = C.ink;
    ctx.font = "900 118px 'Inter Tight', Arial Black, sans-serif";
    ctx.fillText("CODE", 34, 170);
    ctx.fillText("WITH", 34, 290);
    ctx.fillStyle = C.orange;
    ctx.fillText("MICHA", 30, 410);
    ctx.fillStyle = C.ink;
    ctx.font = "500 30px monospace";
    ctx.fillText("</> since day one", 38, 520);
    ctx.fillRect(38, 560, 436, 6);
    ctx.font = "700 28px monospace";
    ctx.fillText("BUILD · SHIP · REPEAT", 38, 620);
  });
  return (
    <group position={[3.3, 3.4, -4.98]}>
      <mesh>
        <boxGeometry args={[1.55, 2.1, 0.04]} />
        <meshStandardMaterial color={C.ink} />
      </mesh>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[1.45, 2.0]} />
        <meshStandardMaterial map={tex} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Plant(props: Place) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        r: (i / 9) * Math.PI * 2,
        h: 1.0 + (i % 3) * 0.35,
        tilt: 0.45 + (i % 2) * 0.2,
      })),
    [],
  );
  return (
    <group {...props}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.32, 0.8, 24]} />
        <meshStandardMaterial color={C.orange} roughness={0.6} />
      </mesh>
      {leaves.map((l, i) => (
        <mesh key={i} position={[Math.sin(l.r) * 0.25, 0.8 + l.h / 2, Math.cos(l.r) * 0.25]} rotation={[Math.cos(l.r) * l.tilt, 0, -Math.sin(l.r) * l.tilt]} castShadow>
          <coneGeometry args={[0.16, l.h, 6]} />
          <meshStandardMaterial color={i % 2 ? "#2f8f5b" : "#3fae6e"} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function Lamp({ night, ...props }: { night: boolean } & Place) {
  return (
    <group {...props}>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.45, 0.1, 24]} />
        <meshStandardMaterial color={C.ink} />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 3.1, 12]} />
        <meshStandardMaterial color={C.ink} />
      </mesh>
      <mesh position={[0, 3.25, 0]}>
        <coneGeometry args={[0.55, 0.6, 24, 1, true]} />
        <meshStandardMaterial color={night ? "#ffd9a0" : C.cream} emissive={night ? "#ffb35c" : "#000"} emissiveIntensity={night ? 1.4 : 0} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[0, 3.0, 0]} intensity={night ? 22 : 0} distance={12} color="#ffb870" castShadow={night} />
    </group>
  );
}

/* ---------------------------------------------------------------- furniture */

export function Desk() {
  const legs: [number, number][] = [
    [-1.75, -4.7],
    [2.35, -4.7],
    [-1.75, -3.5],
    [2.35, -3.5],
  ];
  return (
    <group>
      <mesh position={[0.3, 1.5, -4.1]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.12, 1.5]} />
        <meshStandardMaterial color={C.cream} roughness={0.5} />
      </mesh>
      {legs.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.72, z]} castShadow>
          <boxGeometry args={[0.1, 1.44, 0.1]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
      ))}
      {/* drawers */}
      <mesh position={[-1.25, 0.95, -4.1]} castShadow>
        <boxGeometry args={[0.85, 0.95, 1.3]} />
        <meshStandardMaterial color={C.orange} />
      </mesh>
      <mesh position={[-1.25, 1.05, -3.44]}>
        <boxGeometry args={[0.35, 0.05, 0.03]} />
        <meshStandardMaterial color={C.ink} />
      </mesh>
      {/* gaming chair */}
      <group position={[0.4, 0, -2.3]} rotation-y={0.25}>
        <mesh position={[0, 0.95, 0]} castShadow>
          <boxGeometry args={[1.05, 0.16, 1.0]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
        <mesh position={[0, 1.75, 0.45]} rotation-x={0.12} castShadow>
          <boxGeometry args={[1.05, 1.5, 0.16]} />
          <meshStandardMaterial color={C.ink} />
        </mesh>
        <mesh position={[0, 1.8, 0.36]} rotation-x={0.12}>
          <boxGeometry args={[0.38, 1.3, 0.02]} />
          <meshStandardMaterial color={C.orange} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.8, 12]} />
          <meshStandardMaterial color={C.metal} metalness={0.8} roughness={0.3} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.sin((i / 5) * Math.PI * 2) * 0.35, 0.1, Math.cos((i / 5) * Math.PI * 2) * 0.35]} rotation-y={(i / 5) * Math.PI * 2}>
            <boxGeometry args={[0.08, 0.06, 0.7]} />
            <meshStandardMaterial color={C.ink} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------------------------------------------------------------- interactive objects */

export function Laptop({ screens }: { screens: string[] }) {
  const texs = useTexture(screens);
  const covered = useMemo(() => texs.map((t) => coverTop(t, 16 / 10)), [texs]);
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % covered.length), 2800);
    return () => clearInterval(id);
  }, [covered.length]);
  return (
    <group>
      <RoundedBox args={[1.5, 0.05, 1.0]} radius={0.02} castShadow>
        <meshStandardMaterial color={C.metal} metalness={0.7} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.027, 0.1]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.3, 0.42]} />
        <meshStandardMaterial color="#202227" />
      </mesh>
      <group position={[0, 0.02, -0.49]} rotation-x={-0.22}>
        <RoundedBox args={[1.5, 0.98, 0.04]} radius={0.02} position={[0, 0.49, 0]} castShadow>
          <meshStandardMaterial color={C.metal} metalness={0.7} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.49, 0.021]}>
          <planeGeometry args={[1.42, 0.9]} />
          <meshBasicMaterial color="#050505" />
        </mesh>
        <mesh position={[0, 0.5, 0.023]}>
          <planeGeometry args={[1.36, 0.85]} />
          <meshBasicMaterial map={covered[i]} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

export function Phone() {
  const screen = useCanvasTexture(256, 512, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "#ff6a2b");
    g.addColorStop(1, "#7a2bff");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = "#fff";
    ctx.font = "700 30px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Incoming…", 128, 150);
    ctx.font = "800 40px sans-serif";
    ctx.fillText("Your next", 128, 230);
    ctx.fillText("project?", 128, 278);
    ctx.fillStyle = "#2ecc71";
    ctx.beginPath();
    ctx.arc(128, 420, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "700 40px sans-serif";
    ctx.fillText("✆", 128, 434);
  });
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.z = Math.sin(s.clock.elapsedTime * 22) * 0.025 * (Math.sin(s.clock.elapsedTime * 1.3) > 0.6 ? 1 : 0);
  });
  return (
    <group ref={ref}>
      <RoundedBox args={[0.36, 0.035, 0.72]} radius={0.04} castShadow>
        <meshStandardMaterial color={C.ink} metalness={0.5} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.019, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.32, 0.66]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function Controller() {
  return (
    <group rotation-y={0.35}>
      <RoundedBox args={[0.7, 0.14, 0.34]} radius={0.06} castShadow>
        <meshStandardMaterial color={C.ink} roughness={0.4} />
      </RoundedBox>
      {[-0.27, 0.27].map((x) => (
        <mesh key={x} position={[x, -0.02, 0.17]} rotation-x={Math.PI / 2.4} castShadow>
          <capsuleGeometry args={[0.1, 0.18, 6, 12]} />
          <meshStandardMaterial color={C.ink} roughness={0.4} />
        </mesh>
      ))}
      {/* d-pad */}
      <mesh position={[-0.18, 0.08, 0]}>
        <boxGeometry args={[0.12, 0.03, 0.04]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      <mesh position={[-0.18, 0.08, 0]}>
        <boxGeometry args={[0.04, 0.03, 0.12]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      {/* buttons */}
      {[
        [0.2, -0.05, "#ff6a2b"],
        [0.26, 0, "#ffc23d"],
        [0.2, 0.05, "#3fae6e"],
        [0.14, 0, "#4f7cff"],
      ].map(([x, z, c]) => (
        <mesh key={String(c)} position={[x as number, 0.085, z as number]}>
          <cylinderGeometry args={[0.025, 0.025, 0.03, 12]} />
          <meshStandardMaterial color={c as string} emissive={c as string} emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export function PhotoFrame({ photo }: { photo: string }) {
  const tex = useTexture(photo);
  const covered = useMemo(() => coverTop(tex, 1 / 1.25), [tex]);
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[1.3, 1.6, 0.08]} />
        <meshStandardMaterial color={C.orange} />
      </mesh>
      <mesh position={[0, 0, 0.042]}>
        <planeGeometry args={[1.14, 1.42]} />
        <meshStandardMaterial color={C.cream} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.0, 1.25]} />
        <meshBasicMaterial map={covered} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function Bookshelf() {
  const books = useMemo(() => {
    const colors = [C.orange, C.yellow, "#4f7cff", "#3fae6e", C.cream, "#e8463a", "#8a5cff", C.ink];
    const out: { x: number; y: number; h: number; w: number; c: string; tilt: number }[] = [];
    const shelves = [0.32, 1.12, 1.92, 2.72];
    shelves.forEach((y, si) => {
      let x = -1.05;
      let k = si * 3;
      while (x < 0.85) {
        const w = 0.1 + ((k * 37) % 7) * 0.018;
        const h = 0.48 + ((k * 53) % 5) * 0.05;
        const tilt = k % 9 === 4 ? 0.25 : 0;
        out.push({ x: x + w / 2, y: y + h / 2, h, w, c: colors[(k * 5 + si) % colors.length], tilt });
        x += w + 0.015 + (tilt ? 0.15 : 0);
        k++;
        if (k % 11 === 7) x += 0.3;
      }
    });
    return out;
  }, []);

  return (
    <group>
      {/* frame */}
      {[
        [0, 1.65, -1.25, 0.7, 3.4, 0.06],
        [0, 1.65, 1.25, 0.7, 3.4, 0.06],
        [0, 3.35, 0, 0.7, 0.08, 2.56],
        [-0.33, 1.65, 0, 0.04, 3.4, 2.56],
      ].map(([x, y, z, w, h, d], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color={C.cream} />
        </mesh>
      ))}
      {[0.28, 1.08, 1.88, 2.68].map((y) => (
        <mesh key={y} position={[0, y, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.7, 0.07, 2.5]} />
          <meshStandardMaterial color={C.cream} />
        </mesh>
      ))}
      {books.map((b, i) => (
        <mesh key={i} position={[0, b.y, b.x]} rotation-x={b.tilt} castShadow>
          <boxGeometry args={[0.5, b.h, b.w]} />
          <meshStandardMaterial color={b.c} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export function Snacks() {
  return (
    <group>
      {/* milk tea */}
      <group>
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.13, 0.48, 24]} />
          <meshPhysicalMaterial color="#d8b089" roughness={0.25} transmission={0} clearcoat={0.6} />
        </mesh>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} position={[Math.sin(i * 2.4) * 0.07, 0.05 + (i % 2) * 0.04, Math.cos(i * 2.4) * 0.07]}>
            <sphereGeometry args={[0.035, 10, 10]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
        ))}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.04, 24]} />
          <meshStandardMaterial color={C.cream} />
        </mesh>
        <mesh position={[0.04, 0.72, 0]} rotation-z={0.12}>
          <cylinderGeometry args={[0.025, 0.025, 0.55, 10]} />
          <meshStandardMaterial color={C.orange} />
        </mesh>
      </group>
      {/* donut on a plate */}
      <group position={[0.55, 0, 0.1]}>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <cylinderGeometry args={[0.28, 0.24, 0.04, 32]} />
          <meshStandardMaterial color={C.cream} />
        </mesh>
        <mesh position={[0, 0.1, 0]} rotation-x={Math.PI / 2} castShadow>
          <torusGeometry args={[0.14, 0.07, 16, 32]} />
          <meshStandardMaterial color="#c98a4b" />
        </mesh>
        <mesh position={[0, 0.13, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.14, 0.055, 16, 32]} />
          <meshStandardMaterial color="#5a2d1c" roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}
