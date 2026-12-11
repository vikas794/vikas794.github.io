import { useEffect, useRef, useState } from "react";
import { useHydrated } from "../../hooks/useHydrated";
import { sfx } from "../../lib/sound";

// First visit to the home page only (index.html sets data-intro="play").
// One line draws, a counter climbs from one session to a thousand, a curtain
// lifts and the hero starts. Any key or tap skips it. Never rendered on the
// server, so crawlers and no-JS visitors get the page immediately.
const DURATION = 1700;
const COUNT_TO = 1000;

export default function Preloader() {
  const hydrated = useHydrated();
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const active = hydrated && !done && document.documentElement.dataset.intro === "play";

  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    let frame = 0;
    let timer = 0;
    let finished = false;
    const start = performance.now();

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      root.current?.setAttribute("data-out", "true");
      sfx.chime();
      html.dataset.intro = "done";
      try {
        sessionStorage.setItem("intro", "1");
      } catch {
        /* private mode */
      }
      timer = window.setTimeout(() => setDone(true), 900);
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      root.current?.style.setProperty("--p", eased.toFixed(3));
      if (num.current) num.current.textContent = Math.max(1, Math.round(eased * COUNT_TO)).toLocaleString("en-US");
      if (t < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);

    window.addEventListener("pointerdown", finish, { once: true });
    window.addEventListener("keydown", finish, { once: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
      // A StrictMode re-run restarts cleanly; a real unmount must not trap the hero.
      if (finished) setDone(true);
    };
  }, [active]);

  if (!active) return null;
  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="site-wrap preloader-inner">
        <p className="preloader-name">Vikas Jaiswal</p>
        <p className="preloader-count">
          <span ref={num} className="tabular">1</span>
          <span className="preloader-plus">+</span>
        </p>
        <p className="preloader-label">sessions on one socket</p>
        <span className="preloader-line" />
      </div>
    </div>
  );
}
