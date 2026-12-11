import { useEffect, useRef } from "react";

// The page's one big scene (pinned, scroll-driven). One upstream socket on the
// left; as you scroll, the fan-out on the right grows from a single consumer
// to hundreds, with pulses leaving the socket. The count is illustrative: the
// real figure ("thousands of concurrent sessions") is in the case study.
// Reduced motion / no JS: the stage is not pinned, the diagram is drawn full.

const STEPS = [
  "Kite Connect gives me exactly one upstream socket.",
  "An in-memory STOMP broker fans each tick out. No per-client loop.",
  "Order and wallet paths never wait on a tick.",
];

type Pt = { x: number; y: number };
const MAX = 420;

export default function ScrollScene() {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const host = track.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!host || !cv || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let src: Pt = { x: 0, y: 0 };
    let targets: Pt[] = [];
    let line = "#444";
    let accent = "#f50";
    let frame = 0;
    let visible = false;
    let lastStep = -1;
    let lastCount = -1;
    const pulses: { i: number; t: number; v: number }[] = [];
    let nextPulse = 0;

    const layout = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      const small = w < 700;
      src = { x: w * (small ? 0.12 : 0.34), y: h * (small ? 0.62 : 0.5) };
      const n = small ? 160 : MAX;
      // A deterministic scatter (golden angle) so lines never jump between frames.
      targets = Array.from({ length: n }, (_, i) => {
        const k = (i + 0.5) / n;
        const x0 = small ? w * 0.3 : w * 0.5;
        return {
          x: x0 + (w - x0 - 12) * (0.25 + 0.75 * ((i * 0.61803) % 1)),
          y: h * 0.06 + h * 0.88 * ((k * 7.0 + (i * 0.38197)) % 1),
        };
      });
      const cs = getComputedStyle(host);
      line = cs.getPropertyValue("--field-line").trim() || line;
      accent = cs.getPropertyValue("--accent").trim() || accent;
    };

    const progress = () => {
      if (still) return 1;
      const r = host.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return span <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / span));
    };

    const draw = (p: number, dt: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const shown = Math.max(1, Math.round(Math.pow(p, 2.2) * targets.length));
      // Upstream feed.
      ctx.strokeStyle = line;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, src.y);
      ctx.lineTo(src.x, src.y);
      ctx.stroke();
      ctx.lineWidth = 0.8;
      for (let i = 0; i < shown; i++) {
        const t = targets[i];
        ctx.globalAlpha = i < 12 ? 0.9 : 0.4;
        ctx.beginPath();
        ctx.moveTo(src.x, src.y);
        ctx.quadraticCurveTo(src.x + (t.x - src.x) * 0.55, src.y, t.x, t.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = line;
      for (let i = 0; i < shown; i++) {
        ctx.fillRect(targets[i].x - 1.5, targets[i].y - 1.5, 3, 3);
      }
      // Pulses: rate grows with the number of consumers.
      if (!still) {
        nextPulse -= dt;
        if (nextPulse <= 0) {
          nextPulse = 0.5 / (1 + shown / 40);
          pulses.push({ i: Math.floor(Math.random() * shown), t: 0, v: 0.5 + Math.random() * 0.6 });
        }
      }
      ctx.fillStyle = accent;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.6;
      for (let k = pulses.length - 1; k >= 0; k--) {
        const q = pulses[k];
        q.t += q.v * dt;
        if (q.t >= 1 || q.i >= shown) {
          pulses.splice(k, 1);
          continue;
        }
        const tg = targets[q.i];
        const at = (s: number): Pt => {
          const u = 1 - s;
          const cx = src.x + (tg.x - src.x) * 0.55;
          return { x: u * u * src.x + 2 * u * s * cx + s * s * tg.x, y: u * u * src.y + 2 * u * s * src.y + s * s * tg.y };
        };
        const a = at(Math.max(0, q.t - 0.06));
        const b = at(q.t);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x, b.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(src.x, src.y, 5, 0, Math.PI * 2);
      ctx.fill();
      return shown;
    };

    let last = performance.now();
    const loop = (now: number) => {
      frame = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const p = progress();
      const shown = draw(p, dt);
      const display = Math.max(1, Math.round(Math.pow(p, 2.2) * 1000));
      if (display !== lastCount && count.current) {
        lastCount = display;
        count.current.textContent = display.toLocaleString("en-US") + (p >= 1 ? "+" : "");
      }
      const step = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length * 0.999));
      if (step !== lastStep && list.current) {
        lastStep = step;
        list.current.dataset.live = "true";
        [...list.current.children].forEach((li, i) => ((li as HTMLElement).dataset.on = i === step ? "true" : "false"));
      }
      void shown;
      if (visible) frame = requestAnimationFrame(loop);
    };

    layout();
    if (still) {
      draw(1, 0);
      if (count.current) count.current.textContent = "1,000+";
    }
    const ro = new ResizeObserver(() => {
      layout();
      if (still) draw(1, 0);
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !still;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    io.observe(host);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <section id="scale" aria-labelledby="scale-title" className="scene">
      <div ref={track} className="scene-track">
        <div className="scene-stage">
          <canvas ref={canvas} className="scene-canvas" aria-hidden="true" />
          <div className="site-wrap scene-copy">
            <h2 id="scale-title" className="t-section">
              One socket in. <em>Thousands</em> out.
            </h2>
            <p className="scene-count">
              <span ref={count} className="tabular">1</span>
              <span className="scene-count-label">consumers on the diagram (illustrative)</span>
            </p>
            <ol ref={list} className="scene-steps">
              {STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
