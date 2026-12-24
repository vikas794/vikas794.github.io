import { useEffect, useRef } from "react";
import type { RouteId } from "../lib/seo";
import { useTheme } from "../hooks/useTheme";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { route: "home", href: "/", label: "Home" },
  { route: "projects", href: "/projects/", label: "Projects" },
  { route: "experience", href: "/experience/", label: "Experience" },
  { route: "about", href: "/about/", label: "About" },
  { route: "resume", href: "/resume/", label: "Résumé" },
  { route: "contact", href: "/contact/", label: "Contact" },
];

export function Header({ route }: { route: RouteId }) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector<HTMLElement>("summary")?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  function closeMenu() {
    if (menuRef.current) menuRef.current.open = false;
  }

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="container header-inner">
        <a className="brand" href="/">
          <span className="brand-full">Vikas Jaiswal</span>
          <span className="brand-short" aria-hidden="true">VJ</span>
          <span className="sr-only">, home</span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          {NAV_LINKS.filter((link) => link.route !== "home").map((link) => {
            const active = link.route === route;
            return (
              <a
                key={link.route}
                className={`nav-link${active ? " is-active" : ""}`}
                href={link.href}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </a>
            );
          })}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </nav>

        <div className="header-mobile-actions">
          <a
            className={`mobile-pill${route === "resume" ? " is-active" : ""}`}
            href="/resume/"
            aria-current={route === "resume" ? "page" : undefined}
          >
            Résumé
          </a>
          <a className="mobile-pill mobile-pill-email" href="/contact/">
            <Icon name="mail" size={16} />
            <span>Email</span>
          </a>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <details className="mobile-menu" ref={menuRef}>
            <summary className="menu-toggle" aria-label="Open navigation menu">
              <Icon name="menu" size={20} />
            </summary>
            <div className="mobile-menu-panel">
              <nav aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <a key={link.route} href={link.href} onClick={closeMenu}>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </details>
        </div>
        </div>
      </header>
    </>
  );
}
