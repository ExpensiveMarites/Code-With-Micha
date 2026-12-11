import { useEffect, useState } from "react";

/** True when the browser supports WebGL and the visitor hasn't asked for reduced motion. */
export function use3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gl = false;
    try {
      const c = document.createElement("canvas");
      gl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      gl = false;
    }
    setOk(gl && !reduce);
  }, []);
  return ok;
}
