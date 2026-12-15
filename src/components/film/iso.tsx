import type { ReactNode } from "react";

// One isometric angle for every scene: x runs right-down, y left-down, z up.
const C = Math.cos(Math.PI / 6);
const proj = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * 0.5 - z];
const pts = (list: [number, number, number][]) => list.map(([x, y, z]) => proj(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");

interface BoxProps {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  tone?: "build" | "data" | "warn" | "stop";
  dashed?: boolean;
}

// Three faces, one light from the upper left: top lightest, right darkest.
export function Box({ x, y, z = 0, w, d, h, tone = "build", dashed }: BoxProps) {
  return (
    <g className={`iso iso-${tone}${dashed ? " iso-dashed" : ""}`}>
      <polygon className="iso-l" points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} />
      <polygon className="iso-r" points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} />
      <polygon className="iso-t" points={pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} />
    </g>
  );
}

export function Line({ from, to, className = "lane" }: { from: [number, number, number]; to: [number, number, number]; className?: string }) {
  const [a, b] = [proj(...from), proj(...to)];
  return <line className={className} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
}

export function Dot({ at, tone = "data", r = 4 }: { at: [number, number, number]; tone?: "data" | "stop" | "build"; r?: number }) {
  const [x, y] = proj(...at);
  return <circle className={`dot dot-${tone}`} cx={x} cy={y} r={r} />;
}

export function Label({ at, children, anchor = "middle", hand }: { at: [number, number, number]; children: ReactNode; anchor?: "start" | "middle" | "end"; hand?: boolean }) {
  const [x, y] = proj(...at);
  return (
    <text className={hand ? "frame-hand" : "frame-label"} x={x} y={y} textAnchor={anchor}>
      {children}
    </text>
  );
}

// 420 x 320 canvas with the iso origin near the top centre.
export function Frame({ label, children, ox = 210, oy = 110, h = 320 }: { label: string; children: ReactNode; ox?: number; oy?: number; h?: number }) {
  return (
    <svg className="fm-frame" viewBox={`0 0 420 ${h}`} role="img" aria-label={label}>
      <g transform={`translate(${ox} ${oy})`}>{children}</g>
    </svg>
  );
}
