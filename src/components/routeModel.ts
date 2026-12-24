// One layout for both hero pictures, so the SVG fallback and the 3D scene match.
// Units are world units: x runs along the routes, z across them.
export const ROUTES = [
  { id: "money", label: "Money", color: "#ff6b35", z: -2.2 },
  { id: "data", label: "Data", color: "#8fb4ff", z: 0 },
  { id: "messages", label: "Messages", color: "#3fd39b", z: 2.2 },
] as const;

export const TRACK_FROM = -6;
export const TRACK_TO = 6;
export const GATE_X = 0;
export const TOKENS_PER_ROUTE = 4;
