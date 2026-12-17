import { useEffect, useState } from "react";

export interface Tokens {
  surface: string;
  build: string;
  data: string;
  warn: string;
  stop: string;
  night: boolean;
}

// 3D materials read the same CSS tokens as the page (DESIGN.md section 4).
function read(): Tokens {
  const cs = getComputedStyle(document.documentElement);
  const g = (n: string) => cs.getPropertyValue(n).trim();
  return { surface: g("--surface"), build: g("--build"), data: g("--data"), warn: g("--warn"), stop: g("--stop"), night: g("--glow") === "1" };
}

export function useTokens(): Tokens {
  const [t, setT] = useState(read);
  useEffect(() => {
    const update = () => setT(read());
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", update);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);
  return t;
}

// 3D is an enhancement: skip it for reduced motion, data saver, weak devices
// and browsers without WebGL. The SVG frames carry the story instead.
export function stageOk(): boolean {
  if (typeof window === "undefined") return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  // Phones and tablets: a live WebGL scene under a touch scroll costs frames, and the SVG frames say the same thing.
  if (matchMedia("(pointer: coarse)").matches) return false;
  const n = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (n.connection?.saveData) return false;
  if ((n.deviceMemory && n.deviceMemory <= 2) || (n.hardwareConcurrency && n.hardwareConcurrency <= 2)) return false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}
