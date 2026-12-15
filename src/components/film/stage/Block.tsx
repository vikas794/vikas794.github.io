import { forwardRef, useMemo } from "react";
import { BoxGeometry, Color, EdgesGeometry, type Mesh } from "three";
import type { Tokens } from "./tokens";

type Tone = "build" | "data" | "warn" | "stop";

// A token-coloured block: a faint tint of the tone over the surface colour,
// with crisp tone-coloured edges (the same look as the SVG frames).
const Block = forwardRef<Mesh, { t: Tokens; tone?: Tone; size: [number, number, number]; position?: [number, number, number]; tint?: number }>(
  function Block({ t, tone = "build", size, position, tint = 0.36 }, ref) {
    const edges = useMemo(() => new EdgesGeometry(new BoxGeometry(...size)), [size[0], size[1], size[2]]); // eslint-disable-line react-hooks/exhaustive-deps
    const fill = new Color(t.surface).lerp(new Color(t[tone]), tint);
    return (
      <mesh ref={ref} position={position}>
        <boxGeometry args={size} />
        <meshLambertMaterial color={fill} />
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={t[tone]} />
        </lineSegments>
      </mesh>
    );
  },
);
export default Block;
