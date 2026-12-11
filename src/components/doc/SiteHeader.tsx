import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { runViewTransition } from "../../lib/viewTransition";
import { useHydrated } from "../../hooks/useHydrated";
import { useScroll } from "../../hooks/useScroll";
import { useMotionOk } from "../../motion/media";
import SoundToggle from "../signal/SoundToggle";
import { sfx } from "../../lib/sound";
import { useScrollDirection } from "../../motion/scrollState";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about/", label: "About" },
  { to: "/experience/", label: "Experience" },
  { to: "/projects/", label: "Work" },
  { to: "/resume/", label: "Résumé" },
  { to: "/contact/", label: "Contact" },
];

export default function SiteHeader({
  theme,
  toggleTheme,
}: {
  theme: "light" | "dark";
  toggleTheme: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [sliderReady, setSliderReady] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const hydrated = useHydrated();
  const motionOk = useMotionOk();
  const reduce = useReducedMotion();
  const pastTop = useScroll(80);
  const direction = useScrollDirection();

  // Hide on the way down, come back on any upward scroll. Always visible at
  // the top, with the menu open, or while something inside has focus.
  const hidden = hydrated && motionOk && pastTop && direction === "down" && !menuOpen && !focusWithin;

  // One highlighter that slides to the active link instead of jumping.
  // Until this runs, the per-link active style (CSS) is the fallback.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !hydrated) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>('.nav-link[aria-current="page"]');
      if (!link) {
        setSliderReady(false);
        return;
      }
      nav.style.setProperty("--sx", `${link.offsetLeft}px`);
      nav.style.setProperty("--sy", `${link.offsetTop + link.offsetHeight + 4}px`);
      nav.style.setProperty("--sw", `${link.offsetWidth}px`);
      setSliderReady(true);
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [hydrated, pathname]);

  // Slow soft-edged circular reveal from the button, via the View Transitions API. Falls
  // back to an instant swap when the API is unsupported or the user has
  // asked for reduced motion — toggleTheme() itself never changes.
  function handleThemeToggle(event: MouseEvent<HTMLButtonElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    // Full document extent, not just the viewport — the reveal has to
    // cover the whole scrollable page the transition snapshots, not just
    // whatever's on screen at click time.
    const doc = document.documentElement;
    const radius = Math.hypot(
      Math.max(x, doc.scrollWidth - x),
      Math.max(y, doc.scrollHeight - y)
    );
    doc.style.setProperty("--theme-x", `${x}px`);
    doc.style.setProperty("--theme-y", `${y}px`);
    doc.style.setProperty("--theme-r", `${radius}px`);
    sfx.whoosh();
    runViewTransition("theme", toggleTheme);
  }

  const themeButton = (
    <button onClick={handleThemeToggle} className="theme-toggle" aria-label="Toggle theme" data-theme={theme}>
      <span className="theme-icon theme-icon-sun" aria-hidden={theme !== "dark"}>
        <Sun size={18} />
      </span>
      <span className="theme-icon theme-icon-moon" aria-hidden={theme !== "light"}>
        <Moon size={18} />
      </span>
    </button>
  );

  return (
    <header
      className="vt-persist-header site-header"
      data-hidden={hidden ? "true" : "false"}
      data-top={pastTop ? "false" : "true"}
      data-menu={menuOpen ? "open" : "closed"}
      onFocus={() => setFocusWithin(true)}
      onBlur={() => setFocusWithin(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menuOpen) setMenuOpen(false);
      }}
    >
      <div className="site-wrap header-bar">
        <Link to="/" className="wordmark no-underline" aria-label="Vikas Jaiswal — home">
          <span className="wordmark-name">Vikas Jaiswal</span>
          <span className="wordmark-role" aria-hidden="true">
            Backend engineer
          </span>
        </Link>
        <nav
          ref={navRef}
          className="nav-primary relative hidden items-center gap-7 md:flex"
          aria-label="Primary"
          data-slider={sliderReady ? "on" : "off"}
        >
          {sliderReady && <span className="nav-slider" aria-hidden="true" />}
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => `nav-link no-underline ${isActive ? "text-ink" : "text-ink-2"}`}
            >
              {l.label}
            </NavLink>
          ))}
          <SoundToggle />
          {themeButton}
        </nav>
        <div className="flex items-center gap-1 md:hidden">
          <SoundToggle />
          {themeButton}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span aria-hidden="true">{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
      {menuOpen && (
        <motion.nav
          id="mobile-menu"
          className="mobile-menu md:hidden"
          aria-label="Mobile"
          initial={{ opacity: 0, clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <ul className="site-wrap">
            {NAV_LINKS.map((l, i) => (
              <motion.li
                key={l.to}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 0.08 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) => `mobile-link no-underline ${isActive ? "is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </motion.nav>
      )}
    </header>
  );
}
