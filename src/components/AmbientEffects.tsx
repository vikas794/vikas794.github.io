import { useEffect } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

// Client-only polish: tactile buttons, off-screen animation pausing and a
// console greeting. Renders nothing, and under reduced motion every effect is
// skipped.
export function AmbientEffects() {
  useEffect(() => {
    if (window.matchMedia(REDUCED).matches) return;

    // 1. Tactile buttons: a light magnetic pull toward the pointer.
    const cleanups: Array<() => void> = [];
    if (window.matchMedia(FINE_POINTER).matches) {
      const onMove = (event: PointerEvent) => {
        const btn = (event.target as Element | null)?.closest<HTMLElement>(".btn");
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
        const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
        btn.style.setProperty("--pull-x", `${(dx * 6).toFixed(1)}px`);
        btn.style.setProperty("--pull-y", `${(dy * 4).toFixed(1)}px`);
      };
      const onLeave = (event: PointerEvent) => {
        const btn = event.target instanceof Element ? event.target.closest<HTMLElement>(".btn") : null;
        btn?.style.removeProperty("--pull-x");
        btn?.style.removeProperty("--pull-y");
      };
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onLeave, { passive: true });
      cleanups.push(() => {
        document.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerout", onLeave);
      });
    }

    // 2. Pause looping animations while their visual is off screen.
    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
      document
        .querySelectorAll(".case-study-visual, .hero-lines, .scrolly-diagram-wrap")
        .forEach((node) => observer.observe(node));
      cleanups.push(() => observer.disconnect());
    }

    // 3. Easter egg for anyone who opens the console.
    console.info("HTTP/1.1 200 OK\nX-Hiring: open\nPress Ctrl/Cmd+K to navigate.");

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
