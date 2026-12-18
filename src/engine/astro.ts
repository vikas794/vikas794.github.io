// Astro adapter (ClientRouter). Call start(setup) once from the layout's <script>.
// The leave animation runs IN PARALLEL with fetching the next page, so transitions add no latency.
import { boot, cleanup, enter, leave, syncFlags } from './index';

let navigating = false;
// First load: let the browser paint before GSAP boots (a long init task would otherwise delay first paint and LCP).
const bootAfterPaint = (setup?: () => void) => requestAnimationFrame(() => setTimeout(() => boot(setup), 0));

export function start(setup?: () => void) {
  document.addEventListener('astro:before-preparation', (e) => {
    navigating = true;
    const load = e.loader;
    e.loader = async () => { await Promise.all([leave(), load()]); };
  });
  document.addEventListener('astro:before-swap', () => cleanup());
  document.addEventListener('astro:after-swap', () => {
    syncFlags(); // Astro replaces <html> attributes; restore flags before paint
    document.getElementById('loader')?.remove(); // the loader is first-load only
  });
  document.addEventListener('astro:page-load', () => {
    if (!navigating) return void bootAfterPaint(setup); // first load (boot is idempotent)
    navigating = false;
    enter();
  });
  // Module scripts run after parsing: boot now instead of waiting for the first astro:page-load.
  bootAfterPaint(setup);
}
