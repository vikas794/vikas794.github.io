import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { runThemeTransition } from "../lib/viewTransition";

export function ThemeToggle({ theme, toggleTheme }: { theme: "light" | "dark"; toggleTheme: () => void }) {
  // Reveal spreads from the button; radius reaches the farthest page corner.
  function onClick(event: MouseEvent<HTMLButtonElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const doc = document.documentElement;
    doc.style.setProperty("--theme-x", `${x}px`);
    doc.style.setProperty("--theme-y", `${y}px`);
    doc.style.setProperty(
      "--theme-r",
      `${Math.hypot(Math.max(x, doc.scrollWidth - x), Math.max(y, doc.scrollHeight - y))}px`,
    );
    runThemeTransition(toggleTheme);
  }

  return (
    <button type="button" className="theme-toggle" onClick={onClick} aria-label="Toggle theme" data-theme={theme}>
      {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
