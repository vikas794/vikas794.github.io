import { useEffect, useState } from "react";
import { scenes } from "../../content/scenes";

const CHAPTERS = [{ id: "top", chapter: "Start" }, ...scenes];

// Desktop-only jump list. Highlights the chapter nearest the top of the screen.
export default function ChapterNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="fm-chapters" aria-label="Chapters">
      <ol>
        {CHAPTERS.map((c) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}>
              <span>{c.chapter}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
