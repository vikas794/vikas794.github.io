import { useState } from "react";
import { useHydrated } from "../../hooks/useHydrated";
import { useMotionOk } from "../../motion/media";

// A muted looping video that sits over a drawn fallback. Renders nothing
// without a src, before hydration, under reduced motion, on Save-Data, or if
// the file fails to load.
export default function MediaLoop({ src }: { src?: string }) {
  const hydrated = useHydrated();
  const motionOk = useMotionOk();
  const [failed, setFailed] = useState(false);
  const saveData = hydrated && (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!src || !hydrated || !motionOk || failed || saveData) return null;
  return (
    <video
      className="media-loop"
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      onError={() => setFailed(true)}
    />
  );
}
