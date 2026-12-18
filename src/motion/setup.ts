// Global motion for this site. Runs once on the client, before the first page initializes.
import { gsap } from 'gsap';
import { ease, onPage, onScroll, setLoaderExit, setLoaderFormat, setTransition } from '../engine';
import { startEra } from './era';
import { startFill } from './fill';
import { startIdle } from './idle';

export function setupMotion() {
  // The loader counts releases: 0 to 3 in tenths, so it lands on v3.0, the stamp under it.
  setLoaderFormat((p) => `v${((p / 100) * 3).toFixed(1)}`);
  setLoaderExit((root) => {
    const name = root.querySelector('.loader__name');
    return gsap.timeline()
      .to(name, { yPercent: -110, duration: 0.6, ease: ease.inOut })
      .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: ease.inOut }, '-=0.25');
  });

  // Page transition: "checkout". A signal-yellow panel wipes up carrying the destination.
  let next = '/';
  document.addEventListener('astro:before-preparation', (e) => { next = (e as unknown as { to: URL }).to.pathname; });
  setTransition({
    leave: (c) => {
      const label = c.querySelector('[data-curtain-label]');
      if (label) label.textContent = next === '/' ? 'Home' : next.replace(/^\/|\/$/g, '').split('/').pop()!.replace(/-/g, ' ');
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut });
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.85, ease: ease.inOut }, 0.1)
      .set(c, { autoAlpha: 0 }),
  });

  // The frame steps aside while reading down and returns on the way up.
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 160 && y > last);
    last = y;
  });

  startEra();
  startFill();
  startIdle();
  onPage(() => { last = 0; document.documentElement.classList.remove('frame-away'); });
}
