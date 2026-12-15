import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, type Mesh, type MeshBasicMaterial } from "three";
import Stage from "./Stage";
import Block from "./Block";
import { useTokens, type Tokens } from "./tokens";
import { clamp01, ease, useScrollProgress } from "./scroll";
import { recolor, segments } from "./three-utils";

const GX = [-2.4, 0, 2.4];
const LZ = [-0.75, 0.75]; // lane 0 safe, lane 1 unsafe
const X0 = -4.6;
const X1 = 4.6;
const STALL = GX[1] - 0.6;

// A request passes the gates one by one. The unsafe one is stopped at the
// second gate, which turns red. Scroll moves both along their lanes.
function Scene({ t, progress }: { t: Tokens; progress: { current: number } }) {
  const gates = useRef<(Mesh | null)[]>([]);
  const safe = useRef<Mesh>(null);
  const bad = useRef<Mesh>(null);
  const c = useMemo(() => ({ fill: new Color(), edge: new Color(), build: new Color(t.build), data: new Color(t.data), stop: new Color(t.stop), surf: new Color(t.surface) }), [t]);
  const lanes = useMemo(() => segments(LZ.flatMap((z) => [X0 - 0.4, 0.02, z, X1 + 0.4, 0.02, z]), t.build, 0.45), [t.build]);

  useFrame(({ clock }) => {
    const p = progress.current;
    const sx = X0 + (X1 - X0) * ease(clamp01((p - 0.04) / 0.9));
    const bx = X0 + (STALL - X0) * ease(clamp01((p - 0.04) / 0.6));
    const blocked = clamp01((p - 0.62) / 0.12);
    const px = [sx, bx];
    for (let lane = 0; lane < 2; lane++)
      for (let g = 0; g < 3; g++) {
        const m = gates.current[lane * 3 + g];
        if (!m) continue;
        const open = lane === 1 && g === 1 ? 0 : clamp01(1 - Math.abs(px[lane] - GX[g]) / 0.9);
        const s = 1 - 0.8 * open;
        m.scale.y = s;
        m.position.y = 0.75 * s;
        const red = lane === 1 && g === 1 ? blocked : 0;
        c.fill.copy(c.surf).lerp(c.build, 0.3).lerp(c.data, open * 0.6).lerp(c.stop, red * 0.7);
        c.edge.copy(c.build).lerp(c.data, open).lerp(c.stop, red);
        recolor(m, c.fill, c.edge);
      }
    if (safe.current) safe.current.position.set(sx, 0.3 + Math.sin(clock.elapsedTime * 4) * 0.03, LZ[0]);
    if (bad.current) {
      bad.current.position.set(bx, 0.3, LZ[1]);
      bad.current.scale.setScalar(1 + blocked * 1.6);
      (bad.current.material as MeshBasicMaterial).opacity = 1 - blocked * 0.85;
    }
  });

  return (
    <>
      <primitive object={lanes} />
      {LZ.flatMap((z, lane) => GX.map((x, g) => <Block key={`${lane}${g}`} ref={(m) => void (gates.current[lane * 3 + g] = m)} t={t} size={[0.18, 1.5, 1.2]} position={[x, 0.75, z]} />))}
      <mesh ref={safe}>
        <sphereGeometry args={[0.17, 16, 16]} />
        <meshBasicMaterial color={t.data} toneMapped={false} />
      </mesh>
      <mesh ref={bad}>
        <sphereGeometry args={[0.17, 16, 16]} />
        <meshBasicMaterial color={t.stop} toneMapped={false} transparent />
      </mesh>
    </>
  );
}

export default function TrustStage({ onReady }: { onReady: () => void }) {
  const t = useTokens();
  const progress = useScrollProgress("trust");
  return (
    <Stage worldWidth={9.6} target={[0.2, 0.6, 0]} progress={progress} zoom={[1, 1.08]} onReady={onReady}>
      <Scene t={t} progress={progress} />
    </Stage>
  );
}
