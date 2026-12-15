/* eslint-disable react-hooks/immutability -- imperative three.js updates inside useFrame */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";

// One camera and one light for every scene: true isometric, orthographic,
// light from the upper left so top > left face > right face.
const LOOK = new Vector3();

function Rig({ worldWidth, target, progress, zoom, pan }: { worldWidth: number; target: [number, number, number]; progress?: { current: number }; zoom: [number, number]; pan: boolean }) {
  const { camera, size } = useThree();
  useFrame(() => {
    const p = progress?.current ?? 0;
    const base = size.width / worldWidth;
    const cam = camera as import("three").OrthographicCamera;
    cam.zoom = base * (zoom[0] + (zoom[1] - zoom[0]) * p); // the camera moves as you scroll
    const pn = pan ? (p - 0.5) * 0.9 : 0;
    cam.position.set(10 + pn, 10, 10 - pn);
    cam.lookAt(LOOK.set(target[0] + pn, target[1], target[2] - pn));
    cam.updateProjectionMatrix();
  });
  return null;
}

export default function Stage({
  children,
  worldWidth,
  target = [0, 0.5, 0],
  progress,
  zoom = [1, 1.1],
  pan = true,
  onReady,
}: {
  children: ReactNode;
  worldWidth: number;
  target?: [number, number, number];
  progress?: { current: number };
  zoom?: [number, number];
  pan?: boolean;
  onReady: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Pause rendering when off screen (the tab being hidden pauses rAF itself).
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (host.current) io.observe(host.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="fm-canvas" aria-hidden="true">
      <Canvas
        orthographic
        flat
        dpr={[1, 2]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [10, 10, 10], zoom: 60, near: -50, far: 100 }}
        onCreated={onReady}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 8, 6]} intensity={3.1} />
        <Rig worldWidth={worldWidth} target={target} progress={progress} zoom={zoom} pan={pan} />
        {children}
      </Canvas>
    </div>
  );
}
