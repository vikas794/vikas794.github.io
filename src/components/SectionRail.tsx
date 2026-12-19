import { useEffect, useState } from "react";
import { trackEvent } from "../lib/analytics";

interface RailItem {
  id: string;
  label: string;
}

const RAIL_ITEMS: RailItem[] = [
  { id: "hero", label: "Intro" },
  { id: "case-studies", label: "Case studies" },
  { id: "how-i-work", label: "How I work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "experience", label: "Experience" },
  { id: "atlas", label: "Atlas" },
  { id: "also-shipped", label: "Also shipped" },
  { id: "certifications", label: "Certifications" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export function SectionRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = RAIL_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (element): element is HTMLElement => Boolean(element),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="section-rail" aria-label="Page sections">
      {RAIL_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            className={`section-rail-link${isActive ? " is-active" : ""}`}
            href={`#${item.id}`}
            aria-current={isActive ? "location" : undefined}
            onClick={() => trackEvent("nav_rail_click", { section: item.id })}
          >
            <span className="section-rail-label">{item.label}</span>
            <span className="section-rail-dot" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
