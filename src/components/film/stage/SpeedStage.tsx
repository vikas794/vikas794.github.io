/* eslint-disable react-hooks/immutability -- imperative three.js updates inside useFrame */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, InstancedMesh, LineBasicMaterial, LineSegments, Object3D, Vector3, type Mesh } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stage from "./Stage";
import Block from "./Block";
import { useTokens, type Tokens } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

const PHONE = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
const COLS = PHONE ? 6 : 8;
const ROWS = PHONE ? 4 : 5;
const N = COLS * ROWS;
const PER = PHONE ? 2 : 3; // particles per lane: fewer on phones
const SRC = new Vector3(-3.2, 1.0, -3.2);

// One source, many screens: scroll adds screens (and lanes); particles show
// the same data being shared along every lane. Illustration, not a live feed.
function Scene({ t, progress }: { t: Tokens; progress: { current: number } }) {
  const screens = useRef<(Mesh | null)[]>([]);
  const dots = useRef<InstancedMesh>(null);
  const src = useRef<Mesh>(null);

  // Screens sorted from the grid centre outwards: the inner ones appear first.
  const slots = useMemo(() => {
    const list = [];
    for (let c = 0; c < COLS; c++)
      for (let r = 0; r < ROWS; r++) {
        const x = (c - (COLS - 1) / 2) * 1.05 + 1.6;
        const z = (r - (ROWS - 1) / 2) * 1.15 + 1.6;
        list.push({ pos: new Vector3(x, 0.24, z), d: Math.hypot(c - (COLS - 1) / 2, (r - (ROWS - 1) / 2) * 1.2) });
      }
    return list.sort((a, b) => a.d - b.d).map((s, rank) => ({ ...s, rank }));
  }, []);

  const lines = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(N * 6), 3));
    const m = new LineBasicMaterial({ color: new Color(t.data), transparent: true, opacity: 0.45 });
    return new LineSegments(g, m);
  }, [t.data]);

  useEffect(() => {
    const host = document.getElementById("speed");
    if (!host) return;
    const st = ScrollTrigger.create({ trigger: host, start: "top 85%", end: "bottom 30%", scrub: true, onUpdate: (s) => (progress.current = s.progress) });
    return () => st.kill();
  }, [progress]);

  const tmp = useMemo(() => new Object3D(), []);
  const from = useMemo(() => new Vector3(), []);
  const to = useMemo(() => new Vector3(), []);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    const p = progress.current;
    const shown = 4 + (N - 4) * (1 - Math.pow(1 - p, 2)); // continuous count
    const pos = lines.geometry.getAttribute("position") as BufferAttribute;
    const scale = new Float32Array(N);

    slots.forEach((s, i) => {
      const k = Math.min(1, Math.max(0, shown - s.rank)); // pop in as the count passes it
      scale[i] = k;
      const m = screens.current[i];
      if (m) {
        m.visible = k > 0.01;
        m.position.copy(s.pos);
        m.scale.setScalar(Math.max(0.001, k));
      }
      from.copy(SRC);
      to.set(s.pos.x, s.pos.y + 0.1, s.pos.z).lerp(from, 1 - k);
      pos.setXYZ(i * 2, SRC.x, SRC.y, SRC.z);
      pos.setXYZ(i * 2 + 1, to.x, to.y, to.z);
    });
    pos.needsUpdate = true;

    const inst = dots.current;
    if (inst) {
      for (let i = 0; i < N * PER; i++) {
        const k = Math.floor(i / PER);
        const sl = slots[k];
        const f = (time * 0.42 + (i % PER) / PER + k * 0.137) % 1;
        tmp.position.lerpVectors(SRC, sl.pos, f);
        tmp.position.y += Math.sin(f * Math.PI) * 0.25;
        tmp.scale.setScalar(scale[k] * Math.sin(f * Math.PI) ** 0.5);
        tmp.updateMatrix();
        inst.setMatrixAt(i, tmp.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
    if (src.current) src.current.scale.setScalar(1 + Math.sin(time * 2) * 0.025);
  });

  return (
    <>
      <Block ref={src} t={t} tone="data" size={[1.3, 1.3, 1.3]} position={[SRC.x, SRC.y - 0.35, SRC.z]} tint={0.5} />
      <primitive object={lines} />
      {slots.map((s, i) => (
        <Block key={i} ref={(m) => void (screens.current[i] = m)} t={t} size={[0.7, 0.46, 0.06]} position={[s.pos.x, s.pos.y, s.pos.z]} />
      ))}
      <instancedMesh ref={dots} args={[undefined, undefined, N * PER]} frustumCulled={false}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshBasicMaterial color={t.data} toneMapped={false} transparent blending={t.night ? AdditiveBlending : undefined} />
      </instancedMesh>
    </>
  );
}

export default function SpeedStage({ onReady }: { onReady: () => void }) {
  const t = useTokens();
  const progress = useRef(0);
  return (
    <Stage worldWidth={10.8} target={[0.6, 1.5, 0.6]} progress={progress} onReady={onReady}>
      <Scene t={t} progress={progress} />
    </Stage>
  );
}
