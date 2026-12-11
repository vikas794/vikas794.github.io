import { useEffect } from "react";
import { useLocation } from "react-router";
import { sfx, useSound } from "../lib/sound";

// While sound is on: a tick when the pointer reaches a link or button, a
// packet on click, a whoosh on route change. Fine pointers only for hover.
export default function SoundEngine() {
  const on = useSound();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!on) return;
    sfx.whoosh();
  }, [pathname, on]);

  useEffect(() => {
    if (!on) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let last: Element | null = null;
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest("a, button");
      if (el && el !== last) sfx.tick();
      last = el ?? null;
    };
    const click = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest("a, button")) sfx.click();
    };
    if (fine) document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("click", click, { passive: true });
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("click", click);
    };
  }, [on]);

  return null;
}
