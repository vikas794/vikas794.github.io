import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// 0 to 1 while the scene section crosses the screen. The page scrolls normally;
// this only reads the position (it never pins or changes scroll speed).
export function useScrollProgress(sectionId: string) {
  const p = useRef(0);
  useEffect(() => {
    const host = document.getElementById(sectionId);
    if (!host) return;
    const st = ScrollTrigger.create({ trigger: host, start: "top 85%", end: "bottom 30%", scrub: true, onUpdate: (s) => (p.current = s.progress) });
    return () => st.kill();
  }, [sectionId]);
  return p;
}

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
