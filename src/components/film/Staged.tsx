import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { readView } from "../../lib/view";
import { stageOk } from "./stage/tokens";

// A broken 3D stage must never take the page down: the SVG frame stays.
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const stages = {
  opening: lazy(() => import("./stage/OpeningStage")),
  speed: lazy(() => import("./stage/SpeedStage")),
  trust: lazy(() => import("./stage/TrustStage")),
  ownership: lazy(() => import("./stage/OwnershipStage")),
  next: lazy(() => import("./stage/NextStage")),
};

// The SVG frame always renders (it is the no-3D version). When 3D is allowed,
// the stage loads lazily on top of it and the matching SVG parts step aside.
export default function Staged({ kind, ratio, children }: { kind: keyof typeof stages; ratio: string; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (readView() === "quick" || !stageOk()) return;
    if (kind === "opening") {
      const ric = window.requestIdleCallback as ((cb: () => void, o?: { timeout: number }) => number) | undefined;
      const id = ric ? ric(() => setMount(true), { timeout: 1200 }) : window.setTimeout(() => setMount(true), 400);
      return () => (ric ? window.cancelIdleCallback(id) : clearTimeout(id));
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setMount(true), io.disconnect()), { rootMargin: "900px" });
    if (host.current) io.observe(host.current);
    return () => io.disconnect();
  }, [kind]);

  const Stage = stages[kind];
  return (
    <div ref={host} className={`fm-staged${ready ? " is-3d" : ""}`} data-kind={kind} style={{ aspectRatio: ratio }}>
      {children}
      {mount && (
        <Quiet>
          <Suspense fallback={null}>
            <Stage onReady={() => setReady(true)} />
          </Suspense>
        </Quiet>
      )}
    </div>
  );
}
