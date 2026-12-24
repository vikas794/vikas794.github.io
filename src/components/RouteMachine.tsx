import { GATE_X, ROUTES, TOKENS_PER_ROUTE, TRACK_FROM, TRACK_TO } from "./routeModel";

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
  return (
    <figure className="route-machine">
      <div
        className="route-stage"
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
