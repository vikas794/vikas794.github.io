// The driver: one variable (which release the reader is in) sets the ground, the ink, the
// version stamp and its label. Sections declare data-era; html[data-era] carries it to the CSS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion } from '../engine';

export const ERAS = {
  now: { v: 'v3.0', label: 'Current' },
  v2: { v: 'v2.0', label: 'Released' },
  v1: { v: 'v1.0', label: 'Released' },
  next: { v: 'v4.0', label: 'Unreleased' },
} as const;
type EraKey = keyof typeof ERAS;
const root = () => document.documentElement;

function roll(el: HTMLElement, text: string, instant: boolean) {
  const inner = el.firstElementChild as HTMLElement | null;
  if (!inner || inner.textContent === text) return;
  if (instant || prefersReducedMotion()) { inner.textContent = text; return; }
  gsap.timeline()
    .to(inner, { yPercent: -110, duration: 0.3, ease: ease.soft, overwrite: true })
    .call(() => { inner.textContent = text; })
    .fromTo(inner, { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: ease.out });
}

let current: string | null = null;
export function setEra(key: string, instant = false) {
  if (!(key in ERAS) || key === current) return;
  current = key;
  const e = ERAS[key as EraKey];
  if (instant) { root().classList.add('era-instant'); requestAnimationFrame(() => requestAnimationFrame(() => root().classList.remove('era-instant'))); }
  root().dataset.era = key;
  document.querySelectorAll<HTMLElement>('[data-stamp]').forEach((s) => roll(s, e.v, instant));
  document.querySelectorAll<HTMLElement>('[data-stamp-label]').forEach((s) => { s.textContent = e.label; });
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(root()).getPropertyValue('--c-bg').trim());
}

export function startEra() {
  onPage(() => {
    const secs = [...document.querySelectorAll<HTMLElement>('[data-era]')];
    current = null;
    if (!secs.length) return;
    setEra(secs[0].dataset.era!, true);
    secs.forEach((s) => ScrollTrigger.create({
      trigger: s, start: 'top 55%', end: 'bottom 55%',
      onToggle: (self) => { if (self.isActive) setEra(s.dataset.era!); },
    }));
    return () => { current = null; };
  });
}
