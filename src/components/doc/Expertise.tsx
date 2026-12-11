import { skillGroups } from "../../content/skills";
import SectionHeading from "../SectionHeading";

// Groups ordered from the core of the work outward; each group's lead tools
// are set in the signal colour, the rest in ink. No bars, no percentages.
export default function Expertise() {
  return (
    <section id="expertise" aria-labelledby="stack" className="section section-ruled">
      <div className="site-wrap">
        <SectionHeading id="stack">What I work with</SectionHeading>
        <p className="section-intro">Ordered from the core of the job outward, ending in working knowledge. The highlighted names are where each area starts.</p>
        <ul className="expertise">
          {skillGroups.map((g, i) => (
            <li key={g.title} className="xp-row">
              <span className="xp-count tabular" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="xp-title">{g.title}</h3>
              <p className="xp-tags">
                {g.tags.map((t, k) => (
                  <span key={t} className={g.accentTags.includes(t) ? "xp-tag xp-lead" : "xp-tag"}>
                    {t}
                    {k < g.tags.length - 1 && <span className="xp-sep" aria-hidden="true"> / </span>}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
