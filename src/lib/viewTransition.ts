import { flushSync } from "react-dom";

// Runs `mutate` inside a View Transition so the theme change can animate.
// Falls back to an instant swap without the API or with reduced motion.
let active: ViewTransition | null = null;

export function runThemeTransition(mutate: () => void) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    mutate();
    return;
  }
  active?.skipTransition();
  const root = document.documentElement;
  root.classList.add("vt-theme");
  const transition = document.startViewTransition(() => flushSync(mutate));
  active = transition;
  transition.finished.finally(() => {
    if (active !== transition) return;
    active = null;
    root.classList.remove("vt-theme");
  });
}
