import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

// SSR-safe theme: follows the device unless a manual choice is stored. The
// pre-paint script in index.html sets html.dark / html.light only for a stored
// choice; otherwise CSS follows prefers-color-scheme. We sync from the DOM class in
// useEffect (never during render) to avoid hydration mismatch.
// The browser chrome / status bar follows the page's top colour (the paper
// tone), not the brand accent, and tracks the in-app toggle (class-based, so
// a prefers-color-scheme media pair of meta tags would not).
const THEME_COLOR = { light: "#f6f3ec", dark: "#0a0f1c" } as const;

function applyThemeColor(theme: "light" | "dark") {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
}

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = document.documentElement;
    const stored = (() => {
      try {
        return localStorage.getItem("theme");
      } catch {
        return null;
      }
    })();
    if (stored === "light" || stored === "dark") {
      // Syncing from an external source (localStorage/DOM) on mount, not
      // deriving state from props — the documented SSR-safe pattern above.
      root.classList.toggle("dark", stored === "dark");
      root.classList.toggle("light", stored === "light");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(stored);
      applyThemeColor(stored);
      return;
    }
    // No stored choice: follow the device (the CSS media query already paints it).
    const dark = root.classList.contains("dark") || (!root.classList.contains("light") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setTheme(dark ? "dark" : "light");
  }, []);

  // Only an explicit toggle is written to localStorage or the DOM class. A
  // first visit stores nothing and stays on the dark default; a saved choice
  // is applied by the pre-paint script and the sync effect above, and is never
  // overwritten by mount-time state (or a StrictMode double run).
  const userChose = useRef(false);

  // Layout effect, not a passive one: the theme-toggle click drives this
  // through flushSync inside document.startViewTransition, which only
  // flushes synchronous work up to (and including) layout effects — a
  // passive effect here would land after the transition already
  // snapshotted the "new" frame, and the circular reveal would just
  // flash between two identical (pre-toggle) frames.
  useLayoutEffect(() => {
    if (!userChose.current) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    applyThemeColor(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // private mode — theme simply won't persist
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    userChose.current = true;
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggleTheme };
}
