import { useEffect, useRef, useState } from "react";
import { GATE_X, ROUTES, TOKENS_PER_ROUTE, TRACK_FROM, TRACK_TO } from "./routeModel";

interface NetworkHints {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
}

// The 3D scene is an extra download, so it is skipped on data saver, slow
// networks, weak devices and reduced motion. The SVG below stays in that case.
function canAfford3D(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const { connection, deviceMemory } = navigator as Navigator & NetworkHints;
  if (connection?.saveData || /(^|-)(2g|3g)$/.test(connection?.effectiveType ?? "")) return false;
  if ((deviceMemory ?? 8) < 4) return false;
  return Boolean(document.createElement("canvas").getContext("webgl2"));
}

const iso = (x: number, z: number, y = 0): [number, number] => [240 + (x - z) * 25, 150 + (x + z) * 12.5 - y * 28];
const path = (points: Array<[number, number]>) => `M${points.map((p) => p.join(" ")).join("L")}`;

function StaticMachine() {
  return (
    <svg className="route-svg" viewBox="0 0 480 300" aria-hidden="true">
      {ROUTES.map((route) => (
        <g key={route.id}>
          <path className="route-bed" d={`${path([iso(TRACK_FROM, route.z - 0.65), iso(TRACK_TO, route.z - 0.65), iso(TRACK_TO, route.z + 0.65), iso(TRACK_FROM, route.z + 0.65)])}Z`} />
          <path d={path([iso(TRACK_FROM, route.z), iso(TRACK_TO, route.z)])} stroke={route.color} strokeWidth="3" />
          {Array.from({ length: TOKENS_PER_ROUTE }, (_, index) => {
            const [cx, cy] = iso(TRACK_FROM + ((index + 0.5) / TOKENS_PER_ROUTE) * (TRACK_TO - TRACK_FROM), route.z, 0.3);
            return <ellipse key={index} cx={cx} cy={cy} rx="13" ry="8" fill={route.color} />;
          })}
        </g>
      ))}
      <path className="route-gate" d={path([iso(GATE_X, -3.2), iso(GATE_X, -3.2, 2.4), iso(GATE_X, 3.2, 2.4), iso(GATE_X, 3.2)])} />
    </svg>
  );
}

export function RouteMachine() {
  const host = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"static" | "live">("static");

  useEffect(() => {
    const element = host.current;
    if (!element || !canAfford3D()) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    // After first paint, so the page is readable before the scene downloads.
    const timer = window.setTimeout(() => {
      import("./heroThree")
        .then(({ mountHero }) => {
          if (cancelled) return;
          dispose = mountHero(element);
          setView("live");
        })
        .catch(() => {
          // No WebGL or the chunk failed to load: the SVG is already showing.
        });
    }, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      dispose?.();
      setView("static");
    };
  }, []);

  return (
    <figure className="route-machine" data-view={view}>
      <div
        className="route-stage"
        ref={host}
        role="img"
        aria-label="Three routes, money, data and messages, passing through one security gate."
      >
        <StaticMachine />
      </div>
      <figcaption className="route-legend">
        {ROUTES.map((route) => (
          <span key={route.id} className={`route-key route-key-${route.id}`}>
            {route.label}
          </span>
        ))}
        <span className="route-note">Every request passes the gate</span>
      </figcaption>
    </figure>
  );
}
