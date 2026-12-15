import { BoxGeometry, BufferAttribute, BufferGeometry, EdgesGeometry, LineBasicMaterial, LineDashedMaterial, LineSegments, type Mesh, type MeshLambertMaterial } from "three";

export function dashedBox(size: [number, number, number], color: string, dash = 0.1, gap = 0.08) {
  const l = new LineSegments(new EdgesGeometry(new BoxGeometry(...size)), new LineDashedMaterial({ color, dashSize: dash, gapSize: gap, transparent: true }));
  l.computeLineDistances();
  return l;
}

export function segments(points: number[], color: string, opacity = 1) {
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(points), 3));
  return new LineSegments(g, new LineBasicMaterial({ color, transparent: true, opacity }));
}

// Block meshes carry their edge lines as the first child.
export function recolor(m: Mesh, fill: import("three").Color, edge: import("three").Color) {
  (m.material as MeshLambertMaterial).color.copy(fill);
  ((m.children[0] as LineSegments).material as LineBasicMaterial).color.copy(edge);
}
