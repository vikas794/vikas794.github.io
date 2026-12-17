import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router";
import { Download, Mail, Moon, Sun, Zap } from "lucide-react";
import { profile } from "../../content/profile";
import { runViewTransition } from "../../lib/viewTransition";
import { applyView, readView } from "../../lib/view";

export const RESUME_PDF = "/Vikas_Jaiswal_JavaBackendDeveloper.pdf";

const NAV = [
  { to: "/projects/", label: "Work" },
  { to: "/about/", label: "About" },
  { to: "/experience/", label: "Experience" },
];

export default function Header({ toggleTheme }: { toggleTheme: () => void }) {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [quick, setQuick] = useState(false);

  useEffect(() => {
    if (home) setQuick(readView() === "quick"); // eslint-disable-line react-hooks/set-state-in-effect
  }, [home]);

  function onQuick(e: MouseEvent) {
    if (!home) return; // elsewhere it is a plain link to /?view=quick
    e.preventDefault();
    const next = readView() === "quick" ? "film" : "quick";
    applyView(next);
    setQuick(next === "quick");
  }

  function onTheme(e: MouseEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const doc = document.documentElement;
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    doc.style.setProperty("--theme-x", `${x}px`);
    doc.style.setProperty("--theme-y", `${y}px`);
    doc.style.setProperty("--theme-r", `${Math.hypot(Math.max(x, doc.scrollWidth - x), Math.max(y, doc.scrollHeight - y))}px`);
    runViewTransition("theme", toggleTheme);
  }

  return (
    <header className="vt-persist-header fm-header">
      <div className="fm-wrap fm-header-bar">
        <Link to="/" className="fm-brand">
          <span className="fm-brand-name">{profile.name}</span>
          <span className="fm-brand-role">{profile.role}</span>
        </Link>
        <nav className="fm-nav" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} aria-current={pathname.startsWith(n.to) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="fm-header-actions">
          <a href={home ? (quick ? "/" : "/?view=quick") : "/?view=quick"} className="fm-btn fm-btn-ghost" onClick={onQuick} role={home ? "button" : undefined} aria-pressed={home ? quick : undefined}>
            <Zap size={16} aria-hidden="true" />
            <span>{home && quick ? "Full story" : "Quick view"}</span>
          </a>
          <a href={RESUME_PDF} download className="fm-btn fm-btn-ghost fm-hide-sm">
            <Download size={16} aria-hidden="true" />
            Résumé
          </a>
          <a href={`mailto:${profile.email}`} className="fm-btn fm-btn-primary fm-hide-sm">
            <Mail size={16} aria-hidden="true" />
            Email
          </a>
          <button type="button" className="fm-icon-btn fm-theme" onClick={onTheme} aria-label="Switch between night and day theme">
            <Sun size={20} className="fm-ico-sun" aria-hidden="true" />
            <Moon size={20} className="fm-ico-moon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
