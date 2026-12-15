import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import Seo from "../seo/Seo";
import { atlas } from "../content/atlas";
import { breadcrumbJsonLd } from "../seo/jsonld";
import { OwnershipFrame } from "../components/film/frames";

// Order from DESIGN.md section 8: the answer, one diagram, my part, decisions,
// result, then code collapsed.
export default function AtlasPage() {
  return (
    <>
      <Seo title="Atlas | Vikas Jaiswal" description={atlas.metaDescription} path="/projects/atlas/" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: "Atlas",
          description: atlas.answer,
          codeRepository: atlas.repo,
          programmingLanguage: ["Python", "TypeScript"],
          license: "https://opensource.org/licenses/MIT",
          author: { "@id": "https://vikas794.github.io/#person" },
          dateModified: atlas.updated,
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects/" },
            { name: "Atlas", path: "/projects/atlas/" },
          ])
        )}
      </script>
      <div className="site-wrap page-wrap at">
        <p className="at-crumb"><Link to="/projects/">Projects</Link> / Personal project</p>
        <h1 className="t-display max-w-[20ch]">{atlas.title}</h1>
        <p className="prose mt-6">{atlas.answer}</p>
        <p className="mt-6">
          <a href={atlas.repo} className="fm-btn fm-btn-primary" target="_blank" rel="noopener noreferrer">
            Source on GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </p>
        <p className="at-stack">{atlas.stack}</p>

        <div className="at-diagram"><OwnershipFrame /></div>

        <section aria-labelledby="at-does">
          <h2 id="at-does" className="at-h">What it does</h2>
          <ul className="at-list">{atlas.does.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section aria-labelledby="at-mine">
          <h2 id="at-mine" className="at-h">My part</h2>
          <p className="at-note">Atlas is a shared project. This list is the work recorded under my commits.</p>
          <ul className="at-list">{atlas.mine.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section aria-labelledby="at-dec">
          <h2 id="at-dec" className="at-h">Decisions</h2>
          <dl className="at-dec">
            {atlas.decisions.map((d) => (
              <div key={d.decision}>
                <dt>{d.decision}</dt>
                <dd><b>{d.chosen}.</b> {d.why}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="at-res">
          <h2 id="at-res" className="at-h">Result</h2>
          <p className="prose">A working app with a typed API and a React interface. I did not measure performance or usage, so there are no numbers here.</p>
        </section>
        <details className="at-code">
          <summary>API overview (from the README)</summary>
          <pre className="mp-code"><code>{atlas.endpoints.join("\n")}</code></pre>
        </details>
      </div>
    </>
  );
}
