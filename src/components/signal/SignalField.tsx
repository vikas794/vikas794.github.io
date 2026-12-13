import { useEffect, useRef, type ReactNode } from "react";

// The hero's living diagram of the flagship project: one upstream line runs
// into a single socket, which fans every tick out to many sessions. Pulses
// travel the upstream line and split at the socket; lines bend toward the
// pointer. Decorative (aria-hidden): the real claim is the linked caption.
//
// Geometry comes from CSS (--sx/--sy on .signal-field, per breakpoint), so
// the HTML caption and the canvas socket always sit on the same point.
// Reduced motion draws one still frame. Off-screen or hidden tabs stop the loop.

type Pt = { x: number; y: number };
type Pulse = { line: number; t: number; v: number };

const SEGMENTS = 28;

function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return { x: a * p0.x + b * p1.x + c * p2.x + d * p3.x, y: a * p0.y + b * p1.y + c * p2.y + d * p3.y };
}

export default function SignalField({ children }: { children?: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let src: Pt = { x: 0, y: 0 };
    let targets: Pt[] = [];
    let bend: Pt[] = [];
    let colors = { line: "rgba(237,236,231,.13)", accent: "#ff5c28" };
    const pointer = { x: -9999, y: -9999, on: false };
    let pulses: Pulse[] = [];
    let feed = 0; // upstream pulse position 0..1
    let ring = 0; // socket ring after each split
    const born = performance.now();
    let frame = 0;
    let visible = true;

    const readColors = () => {
      const cs = getComputedStyle(host);
      colors = {
        line: cs.getPropertyValue("--field-line").trim() || colors.line,
        accent: cs.getPropertyValue("--accent").trim() || colors.accent,
      };
    };

    const layout = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = r.width < 700 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const cs = getComputedStyle(host);
      src = { x: w * (parseFloat(cs.getPropertyValue("--sx")) || 0.5), y: h * (parseFloat(cs.getPropertyValue("--sy")) || 0.7) };
      const n = w < 700 ? 20 : 60;
      const top = h * (parseFloat(cs.getPropertyValue("--fan-top")) || 0.04);
      const bottom = h * 1.04;
      targets = Array.from({ length: n }, (_, i) => {
        const k = i / (n - 1);
        // Denser toward the socket's own height: reads as depth, not a comb.
        const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        return { x: w + 24, y: top + (bottom - top) * (0.15 * k + 0.85 * eased) };
      });
      bend = targets.map(() => ({ x: 0, y: 0 }));
      readColors();
    };

    const control = (i: number): [Pt, Pt, Pt, Pt] => {
      const t = targets[i];
      const b = bend[i];
      const dx = t.x - src.x;
      return [src, { x: src.x + dx * 0.34 + b.x, y: src.y + b.y }, { x: src.x + dx * 0.6 + b.x, y: t.y + b.y * 0.6 }, t];
    };

    const draw = (now: number) => {
      const intro = still ? 1 : Math.min(1, Math.max(0, (now - born) / 1400));
      const reach = 1 - Math.pow(1 - intro, 3);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";

      // Upstream: the one socket's feed, from the left edge.
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, src.y);
      ctx.lineTo(src.x * Math.min(1, reach * 2), src.y);
      ctx.stroke();

      // Fan-out lines, bent toward the pointer.
      for (let i = 0; i < targets.length; i++) {
        const c = control(i);
        const mid = bez(c[0], c[1], c[2], c[3], 0.5);
        let gx = 0;
        let gy = 0;
        let heat = 0;
        if (pointer.on) {
          const d = Math.hypot(pointer.x - mid.x, pointer.y - mid.y);
          heat = Math.max(0, 1 - d / 240);
          gx = (pointer.x - mid.x) * 0.38 * heat;
          gy = (pointer.y - mid.y) * 0.38 * heat;
        }
        bend[i].x += (gx - bend[i].x) * 0.12;
        bend[i].y += (gy - bend[i].y) * 0.12;
        const lineReach = Math.max(0, Math.min(1, reach * 1.6 - (i / targets.length) * 0.6));
        if (lineReach <= 0) continue;
        ctx.globalAlpha = 0.55 + heat * 0.9;
        ctx.strokeStyle = heat > 0.15 ? colors.accent : colors.line;
        ctx.lineWidth = heat > 0.15 ? 1 : 0.9;
        ctx.beginPath();
        ctx.moveTo(src.x, src.y);
        for (let s = 1; s <= SEGMENTS; s++) {
          const p = bez(c[0], c[1], c[2], c[3], (s / SEGMENTS) * lineReach);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Pulses: short bright segments with a head.
      ctx.strokeStyle = colors.accent;
      ctx.fillStyle = colors.accent;
      ctx.lineWidth = 1.8;
      const drawPulseOn = (i: number, t: number) => {
        const c = control(i);
        const a = bez(c[0], c[1], c[2], c[3], Math.max(0, t - 0.05));
        const b = bez(c[0], c[1], c[2], c[3], t);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x, b.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      };
      if (still) {
        [6, 19, 33, 47].forEach((i, k) => i < targets.length && drawPulseOn(i, 0.35 + k * 0.14));
      } else {
        pulses.forEach((p) => drawPulseOn(p.line, p.t));
        if (reach > 0.5) {
          const fx = src.x * feed;
          ctx.beginPath();
          ctx.moveTo(Math.max(0, fx - 46), src.y);
          ctx.lineTo(fx, src.y);
          ctx.stroke();
        }
      }

      // The socket.
      if (ring > 0) {
        ctx.globalAlpha = ring;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(src.x, src.y, 6 + (1 - ring) * 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(src.x, src.y, 4.5 * reach, 0, Math.PI * 2);
      ctx.fill();
    };

    let last = performance.now();
    const tick = (now: number) => {
      frame = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now - born > 900) {
        feed += dt * 1.25;
        if (feed >= 1) {
          feed = 0;
          ring = 1;
          // One tick in, many out: the whole point of the project.
          const k = 4 + Math.floor(Math.random() * 5);
          for (let j = 0; j < k; j++) {
            pulses.push({ line: Math.floor(Math.random() * targets.length), t: 0, v: 0.45 + Math.random() * 0.5 });
          }
        }
      }
      ring = Math.max(0, ring - dt * 1.8);
      pulses = pulses.filter((p) => (p.t += p.v * dt) < 1.06);
      draw(now);
      if (visible) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && visible && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    layout();
    if (still) draw(performance.now());
    else start();

    const ro = new ResizeObserver(() => {
      layout();
      if (still) draw(performance.now());
    });
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible) start();
      else stop();
    });
    io.observe(host);
    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
      else stop();
    };
    document.addEventListener("visibilitychange", onVis);
    const mo = new MutationObserver(() => {
      readColors();
      if (still) draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // The hero section (not the canvas) receives the pointer, so text stays selectable.
    const section = host.closest("section") ?? host;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
    };
    const onLeave = () => {
      pointer.on = false;
    };
    if (!still) {
      section.addEventListener("pointermove", onMove as EventListener);
      section.addEventListener("pointerleave", onLeave);
    }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      section.removeEventListener("pointermove", onMove as EventListener);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={hostRef} className="signal-field">
      <canvas ref={canvasRef} aria-hidden="true" />
      {children}
    </div>
  );
}
