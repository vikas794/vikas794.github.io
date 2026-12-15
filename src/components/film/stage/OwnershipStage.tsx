/* eslint-disable react-hooks/immutability -- imperative three.js updates inside useFrame */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferAttribute, type InstancedMesh, type LineSegments, type Mesh, Object3D, Vector3 } from "three";
import Stage from "./Stage";
import Block from "./Block";
import { useTokens, type Tokens } from "./tokens";
import { clamp01, ease, useScrollProgress } from "./scroll";
import { segments } from "./three-utils";

const H = 0.5;
const SIZE = 3.2;
const ATLAS_FAR = new Vector3(-1.5, 0.5, 6.2);
const ATLAS_NEAR = new Vector3(-1.5, 0.5, 3.9);
const DOCK = new Vector3(-0.4, 0, 1.6); // y is set to the API slab

// Database, API and a React screen start apart and settle into one system.
// Then Atlas, the project built end to end, docks against the API.
function Scene({ t, progress }: { t: Tokens; progress: { current: number } }) {
  const slabs = useRef<(Mesh | null)[]>([]);
  const atlas = useRef<Mesh>(null);
  const guides = useRef<LineSegments>(null);
  const link = useRef<LineSegments>(null);
  const dots = useRef<InstancedMesh>(null);
  const tmp = useMemo(() => new Object3D(), []);
  const guideObj = useMemo(() => segments([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], t.data, 0.5), [t.data]);
  const linkObj = useMemo(() => segments([0, 0, 0, 0, 0, 0], t.warn, 0.8), [t.warn]);
  const from = useMemo(() => new Vector3(), []);
  const to = useMemo(() => new Vector3(), []);

  useFrame(({ clock }) => {
    const p = progress.current;
    const settle = ease(clamp01(p / 0.5));
    const gap = 1.7 * (1 - settle) + 0.06;
    const ys = [0, 1, 2].map((i) => H / 2 + i * (H + gap));
    slabs.current.forEach((m, i) => m && m.position.set(0, ys[i], 0));

    if (guides.current) {
      const pos = guides.current.geometry.getAttribute("position") as BufferAttribute;
      const k = SIZE / 2 - 0.02;
      const corners = [[-k, -k], [k, -k], [k, k], [-k, k]];
      corners.forEach(([x, z], i) => {
        pos.setXYZ(i * 2, x, 0, z);
        pos.setXYZ(i * 2 + 1, x, ys[2] + H / 2, z);
      });
      pos.needsUpdate = true;
      (guides.current.material as import("three").LineBasicMaterial).opacity = 0.5 * (1 - settle);
    }

    const a = ease(clamp01((p - 0.5) / 0.3));
    if (atlas.current) {
      atlas.current.visible = a > 0.01;
      atlas.current.position.lerpVectors(ATLAS_FAR, ATLAS_NEAR, a);
      atlas.current.position.y = 0.5 + ys[1] - H / 2 - 0.2;
      atlas.current.scale.setScalar(Math.max(0.001, a));
    }
    if (link.current) {
      link.current.visible = a > 0.95;
      from.copy(ATLAS_NEAR).add(new Vector3(0.5, 0, -0.5));
      from.y = atlas.current?.position.y ?? 0.5;
      to.copy(DOCK);
      to.y = ys[1];
      const pos = link.current.geometry.getAttribute("position") as BufferAttribute;
      pos.setXYZ(0, from.x, from.y, from.z);
      pos.setXYZ(1, to.x, to.y, to.z);
      pos.needsUpdate = true;
    }
    const inst = dots.current;
    if (inst) {
      for (let i = 0; i < 4; i++) {
        const f = (clock.elapsedTime * 0.5 + i / 4) % 1;
        tmp.position.lerpVectors(from, to, f);
        tmp.scale.setScalar(a > 0.95 ? Math.sin(f * Math.PI) ** 0.5 : 0);
        tmp.updateMatrix();
        inst.setMatrixAt(i, tmp.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <primitive ref={guides} object={guideObj} />
      <Block ref={(m) => void (slabs.current[0] = m)} t={t} size={[SIZE, H, SIZE]} position={[0, H / 2, 0]} />
      <Block ref={(m) => void (slabs.current[1] = m)} t={t} size={[SIZE, H, SIZE]} position={[0, 1, 0]} />
      <Block ref={(m) => void (slabs.current[2] = m)} t={t} tone="data" size={[SIZE, H, SIZE]} position={[0, 2, 0]} />
      <Block ref={atlas} t={t} tone="warn" size={[1, 1, 1]} position={ATLAS_FAR.toArray()} />
      <primitive ref={link} object={linkObj} />
      <instancedMesh ref={dots} args={[undefined, undefined, 4]} frustumCulled={false}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshBasicMaterial color={t.warn} toneMapped={false} />
      </instancedMesh>
    </>
  );
}

export default function OwnershipStage({ onReady }: { onReady: () => void }) {
  const t = useTokens();
  const progress = useScrollProgress("ownership");
  return (
    <Stage worldWidth={9.4} target={[-0.4, 1.6, 1.2]} progress={progress} zoom={[0.95, 1.1]} pan={false} onReady={onReady}>
      <Scene t={t} progress={progress} />
    </Stage>
  );
}
