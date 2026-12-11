import { Suspense } from "react";
import { Float, PerspectiveCamera, View } from "@react-three/drei";
import { Flow, Laptop, Phone, PointerTilt, Studio } from "./Objects";

export type DeviceKind = "laptop" | "phone" | "flow";

/** A DOM box whose contents are drawn by the shared 3D canvas. */
export default function DeviceView({
  kind,
  screens,
  tint,
  className,
}: {
  kind: DeviceKind;
  screens: string[];
  tint?: string;
  className?: string;
}) {
  const cam = kind === "phone" ? 5.2 : kind === "flow" ? 7.4 : 7.6;
  return (
    <View className={className}>
      <PerspectiveCamera makeDefault position={[0, 0.4, cam]} fov={38} />
      <Studio tint={tint} />
      <Suspense fallback={null}>
        <PointerTilt baseY={kind === "laptop" ? -0.35 : kind === "phone" ? 0.25 : 0} baseX={kind === "laptop" ? 0.32 : 0} strength={kind === "flow" ? 0.25 : 0.4}>
          <Float speed={1.6} rotationIntensity={kind === "flow" ? 0 : 0.25} floatIntensity={0.6}>
            {kind === "laptop" && <Laptop screens={screens} />}
            {kind === "phone" && <Phone screen={screens[0]} />}
            {kind === "flow" && <Flow />}
          </Float>
        </PointerTilt>
      </Suspense>
    </View>
  );
}
