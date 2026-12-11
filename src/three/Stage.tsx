import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";

/** One fixed, full-screen canvas. Every <DeviceView> on the page renders into it. */
export default function Stage() {
  return (
    <Canvas
      className="!fixed inset-0 !pointer-events-none"
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 5 }}
      eventSource={document.getElementById("root") ?? undefined}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <View.Port />
    </Canvas>
  );
}
