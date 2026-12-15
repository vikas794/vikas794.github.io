import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { GridHelper, type LineBasicMaterial, type LineSegments, type Mesh } from "three";
import Stage from "./Stage";
import Block from "./Block";
import { useTokens, type Tokens } from "./tokens";
import { clamp01, ease, useScrollProgress } from "./scroll";
import { dashedBox } from "./three-utils";

const HEIGHTS = [
  [1.2, 2.2, 1.0, 1.7],
  [1.8, 0.9, 2.5, 1.1],
  [1.0, 2.0, 1.4, 2.3],
  [2.4, 1.2, 1.7, 0.9],
];
const STEP = 1.5;
const OFFSET = 1.5;
const GAP = { i: 2, j: 1 }; // the unfinished block

// The camera pulls out from one block to the whole blueprint city; blocks rise
// outward from the middle. One block stays unfinished (dashed).
function Scene({ t, progress }: { t: Tokens; progress: { current: number } }) {
  const blocks = useRef<{ m: Mesh; h: number; d: number }[]>([]);
  const ghost = useRef<LineSegments>(null);
  const grid = useMemo(() => {
    const g = new GridHelper(9, 18, t.build, t.build);
    const m = g.material as LineBasicMaterial;
    m.transparent = true;
    m.opacity = 0.22;
    return g;
  }, [t.build]);
  const dashed = useMemo(() => dashedBox([1, 1.9, 1], t.warn, 0.12, 0.09), [t.warn]);

  useFrame(({ clock }) => {
    const p = progress.current;
    blocks.current.forEach(({ m, h, d }) => {
      if (!m) return;
      const s = ease(clamp01((p + 0.2 - d * 0.1) / 0.32));
      m.visible = s > 0.01;
      m.scale.y = Math.max(0.001, s);
      m.position.y = (h * s) / 2;
    });
    if (ghost.current) {
      ghost.current.position.y = 0.95 + Math.sin(clock.elapsedTime * 1.6) * 0.05;
      (ghost.current.material as LineBasicMaterial).opacity = 0.65 + 0.3 * Math.sin(clock.elapsedTime * 2.2);
    }
  });

  const cells = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      if (i === GAP.i && j === GAP.j) continue;
      const d = Math.hypot(i - 1.5, j - 1.5);
      cells.push(
        <Block
          key={`${i}-${j}`}
          ref={(m) => { if (m) blocks.current[i * 4 + j] = { m, h: HEIGHTS[i][j], d }; }}
          t={t}
          size={[1, HEIGHTS[i][j], 1]}
          position={[i * STEP - OFFSET, HEIGHTS[i][j] / 2, j * STEP - OFFSET]}
          tint={0.3}
        />,
      );
    }

  return (
    <>
      <primitive object={grid} />
      {cells}
      <group position={[GAP.i * STEP - OFFSET, 0, GAP.j * STEP - OFFSET]}>
        <primitive ref={ghost} object={dashed} />
      </group>
    </>
  );
}

export default function NextStage({ onReady }: { onReady: () => void }) {
  const t = useTokens();
  const progress = useScrollProgress("next");
  return (
    <Stage worldWidth={10.2} target={[0, 0.9, 0]} progress={progress} zoom={[2.2, 1]} pan={false} onReady={onReady}>
      <Scene t={t} progress={progress} />
    </Stage>
  );
}
