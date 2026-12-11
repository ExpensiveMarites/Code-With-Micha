import { useMemo } from "react";
import * as THREE from "three";

export const C = {
  wall: "#1d2742",
  wallSide: "#24315a",
  floor: "#c48a55",
  floorDark: "#a8723f",
  orange: "#ff6a2b",
  yellow: "#ffc23d",
  ink: "#141418",
  cream: "#f4ead9",
  metal: "#c9ccd3",
};

/** Draw onto a 2D canvas once and use it as a texture (no image downloads needed). */
export function useCanvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void, deps: unknown[] = []) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d")!;
    draw(ctx);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

