import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BoxGeometry, EdgesGeometry, LineDashedMaterial, LineSegments, type Group, type Mesh } from "three";
import gsap from "gsap";
import Stage from "./Stage";
import Block from "./Block";
import { useTokens, type Tokens } from "./tokens";
import { useFinePointer, useMotionOk } from "../../../motion/media";

const SIZE = 1.5;
const PACKETS = 4; // small blocks that stream into the big one: many requests, one answer

// The question's answer is a solid block: it rises out of the flat sketch,
// then an unfinished (dashed) block hovers above it.
function Scene({ t }: { t: Tokens }) {
  const cube = useRef<Group>(null);
  const ghost = useRef<Group>(null);
  const state = useRef({ lift: 0 });

  const dashed = useMemo(() => {
    const g = new EdgesGeometry(new BoxGeometry(0.9, 0.9, 0.9));
    const m = new LineDashedMaterial({ color: t.data, dashSize: 0.1, gapSize: 0.08 });
    const l = new LineSegments(g, m);
    l.computeLineDistances();
    return l;
  }, [t.data]);

  useEffect(() => {
    const intro = document.documentElement.getAttribute("data-intro") === "play";
    // Lift once the typed headline and the sketch are done (about 1.6s after
    // navigation). If 3D arrives after that, the SVG block was already showing,
    // so start lifted instead of replaying the rise.
    const wait = 1.6 - performance.now() / 1000;
    const rise = intro && wait > 0;
    const tween = gsap.to(state.current, { lift: 1, duration: rise ? 1.1 : 0.01, delay: rise ? wait : 0, ease: "power3.out" });
    const done = () => tween.progress(1);
    window.addEventListener("fm-intro-done", done);
    return () => {
      window.removeEventListener("fm-intro-done", done);
      tween.kill();
    };
  }, []);

  // The blocks turn toward the pointer (fine pointers only); everyone else gets a slow sway.
  const rig = useRef<Group>(null);
  const packets = useRef<(Mesh | null)[]>([]);
  const aim = useRef(0);
  const motionOk = useMotionOk();
  const fine = useFinePointer();
  useEffect(() => {
    if (!motionOk || !fine) return;
    const move = (ev: PointerEvent) => { aim.current = (ev.clientX / window.innerWidth - 0.5) * 2; };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [motionOk, fine]);

  useFrame(({ clock }, dt) => {
    if (rig.current) {
      const want = motionOk ? (fine ? aim.current * 0.55 : Math.sin(clock.elapsedTime * 0.5) * 0.18) : 0;
      rig.current.rotation.y += (want - rig.current.rotation.y) * Math.min(1, dt * 4);
    }
    const e = state.current.lift;
    packets.current.forEach((m, i) => {
      if (!m) return;
      const k = ((clock.elapsedTime * 0.22 + i / PACKETS) % 1);
      m.visible = e > 0.9;
      m.position.set(0.85 + (1 - k) * 4.2, 0.12, ((i % 2) - 0.5) * 0.7);
      m.scale.setScalar(Math.min(1, (1 - k) * 4, k * 6));
    });
    if (cube.current) {
      const s = 0.04 + 0.96 * e;
      cube.current.scale.y = s;
      cube.current.position.y = (SIZE * s) / 2;
    }
    if (ghost.current) {
      ghost.current.visible = e > 0.7;
      ghost.current.position.y = SIZE + 0.75 + Math.sin(clock.elapsedTime * 1.4) * 0.06;
      ghost.current.scale.setScalar(Math.min(1, Math.max(0, (e - 0.7) / 0.3)));
    }
  });

  return (
    <group ref={rig}>
      <group ref={cube}>
        <Block t={t} size={[SIZE, SIZE, SIZE]} />
      </group>
      {Array.from({ length: PACKETS }, (_, i) => (
        <mesh key={i} ref={(m) => { packets.current[i] = m; }} visible={false}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshBasicMaterial color={t.data} />
        </mesh>
      ))}
      <group ref={ghost}>
        <primitive object={dashed} />
      </group>
    </group>
  );
}

export default function OpeningStage({ onReady }: { onReady: () => void }) {
  const t = useTokens();
  return (
    <Stage worldWidth={6.5} target={[-0.9, 1.5, 0.9]} onReady={onReady}>
      <Scene t={t} />
    </Stage>
  );
}
