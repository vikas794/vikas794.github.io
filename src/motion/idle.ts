// Idle input: the hero name leans a few pixels toward the pointer and drifts on a slow clock;
// the footer uptime counts real seconds. Everything rides the GSAP ticker and rests off screen.
import { gsap } from 'gsap';
import { isTouch, onPage, prefersReducedMotion } from '../engine';

const started = performance.now();
const clock = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function startIdle() {
  // Uptime: a real count of how long this tab has been open. Text only, updated once a second.
  let last = -1;
  gsap.ticker.add(() => {
    const s = Math.floor((performance.now() - started) / 1000);
    if (s === last) return;
    last = s;
    document.querySelectorAll<HTMLElement>('[data-uptime]').forEach((el) => { el.textContent = `up ${clock(s)}`; });
  });

  onPage(() => {
    const name = document.querySelector<HTMLElement>('[data-drift]');
    if (!name || prefersReducedMotion()) return;
    const aim = { x: 0, y: 0 }, pos = { x: 0, y: 0 };
    const move = (e: PointerEvent) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; };
    if (!isTouch()) addEventListener('pointermove', move, { passive: true });
    let on = true;
    const io = new IntersectionObserver(([en]) => { on = en.isIntersecting; });
    io.observe(name);
    const tick = (t: number) => {
      if (!on) return;
      const k = 1 - Math.pow(0.94, gsap.ticker.deltaRatio());
      pos.x += (aim.x - pos.x) * k; pos.y += (aim.y - pos.y) * k;
      gsap.set(name, { x: pos.x * -26 + Math.sin(t * 0.35) * 5, y: pos.y * -14 + Math.cos(t * 0.27) * 3 });
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); removeEventListener('pointermove', move); io.disconnect(); };
  });
}
