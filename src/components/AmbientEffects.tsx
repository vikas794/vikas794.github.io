import { useEffect, useState } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const INTRO_KEY = "vj-intro-seen";
const INTRO_MS = 1100;

// Client-only polish: tactile buttons, off-screen animation pausing, a
// skippable once-per-session intro and a console greeting. Renders nothing on
// the server and under reduced motion every effect is skipped.
export function AmbientEffects() {
  const [intro, setIntro] = useState(false);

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
        .querySelectorAll(".case-study-visual, .hero-visual, .scrolly-diagram-wrap")
        .forEach((node) => observer.observe(node));
      cleanups.push(() => observer.disconnect());
    }

    // 3. Intro: once per session, only on the home route, on top of real content.
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      seen = true;
    }
    if (!seen && !navigator.webdriver && document.documentElement.dataset.route !== "resume" && location.pathname === "/") {
      setIntro(true);
      const end = () => setIntro(false);
      const timer = window.setTimeout(end, INTRO_MS);
      window.addEventListener("keydown", end, { once: true });
      window.addEventListener("wheel", end, { once: true, passive: true });
      window.addEventListener("touchstart", end, { once: true, passive: true });
      cleanups.push(() => {
        window.clearTimeout(timer);
        window.removeEventListener("keydown", end);
        window.removeEventListener("wheel", end);
        window.removeEventListener("touchstart", end);
      });
    }

    // 4. Easter egg for anyone who opens the console.
    console.info("HTTP/1.1 200 OK\nX-Hiring: open\nPress Ctrl/Cmd+K to navigate.");

    return () => cleanups.forEach((fn) => fn());
  }, []);

  if (!intro) return null;
  return (
    <div className="intro" aria-hidden="true">
      <span className="intro-mark">
        <span className="intro-brace">{"{"}</span>VJ<span className="intro-brace">{"}"}</span>
      </span>
    </div>
  );
}
