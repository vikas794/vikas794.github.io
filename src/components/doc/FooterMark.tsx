import { useEffect, useRef, useState } from "react";
import { useFinePointer } from "../../motion/media";

const R_REST = 0;
const R_HOVER = 110;
const R_BIG = 190;

// The footer name. The letters are filled with a vector "one socket in, thousands
// out" scene (a CSS background clipped to the real text, so it is crisp at any size
// and the geometry is exact). On a mouse, a lens follows the pointer and shows the
// role, huge and drifting, in the accent colour. Plain text without JS or with reduced motion.

export default function FooterMark({ text, reveal }: { text: string; reveal: string }) {
  const fine = useFinePointer();
  const root = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  // static: server / first paint. armed: below the fold, waiting. in: on screen, plays the entrance.
  const [phase, setPhase] = useState<"static" | "armed" | "in">("static");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let first = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setPhase("in");
        io.disconnect();
      } else if (first) setPhase("armed");
      first = false;
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lens: a trailing circle that grows on hover and again on click.
  useEffect(() => {
    const el = root.current;
    const l = lens.current;
    if (!fine || !el || !l) return;
    let frame = 0;
    let hover = false;
    let big = false;
    const aim = { x: 0, y: 0, r: R_REST };
    const cur = { x: 0, y: 0, r: R_REST };

    const draw = () => {
      cur.x += (aim.x - cur.x) * 0.22;
      cur.y += (aim.y - cur.y) * 0.22;
      cur.r += (aim.r - cur.r) * 0.18;
      l.style.setProperty("--lx", `${cur.x.toFixed(1)}px`);
      l.style.setProperty("--ly", `${cur.y.toFixed(1)}px`);
      l.style.setProperty("--lr", `${Math.max(cur.r, 0).toFixed(1)}px`);
      const settled = Math.abs(aim.x - cur.x) + Math.abs(aim.y - cur.y) + Math.abs(aim.r - cur.r) < 0.5;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const place = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      aim.x = e.clientX - b.left;
      aim.y = e.clientY - b.top;
    };
    const enter = (e: PointerEvent) => {
      place(e);
      if (!hover) {
        cur.x = aim.x;
        cur.y = aim.y;
      }
      hover = true;
      aim.r = big ? R_BIG : R_HOVER;
      kick();
    };
    const move = (e: PointerEvent) => {
      place(e);
      kick();
    };
    const leave = () => {
      hover = false;
      aim.r = R_REST;
      kick();
    };
    const click = () => {
      big = !big;
      aim.r = big ? R_BIG : R_HOVER;
      kick();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", click);
    };
  }, [fine]);

  const track = `${reveal} · `.repeat(4);
  return (
    <div ref={root} className="footer-mark-stage" data-phase={phase} aria-hidden="true">
      <p className="footer-mark footer-mark-name">{text}</p>
      {fine && (
        <span ref={lens} className="footer-mark-lens">
          <p className="footer-mark footer-mark-lens-text">
            <span className="footer-mark-track">{track}</span>
          </p>
        </span>
      )}
    </div>
  );
}
