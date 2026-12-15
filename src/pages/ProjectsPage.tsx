import Seo from "../seo/Seo";
import { projectListJsonLd, breadcrumbJsonLd } from "../seo/jsonld";
import { caseStudies, alsoShipped } from "../content/projects";
import Reveal, { RevealItem } from "../components/Reveal";
import HeadlineReveal from "../components/HeadlineReveal";
import SectionHeading from "../components/SectionHeading";
import { Link } from "react-router";
import { atlas } from "../content/atlas";
import FeatureMap from "../components/map/FeatureMap";
import WorkShowcase from "../components/doc/WorkShowcase";

// Three deep entries plus an Also-shipped ledger. Same showcase as Home.
export default function ProjectsPage() {
  return (
    <>
      <Seo
        title="Projects | Vikas Jaiswal · Case Studies"
        description="Three backend case studies: market-tick fan-out, healthcare performance and SQL-injection hardening."
        path="/projects/"
      />
      <script type="application/ld+json">{JSON.stringify(projectListJsonLd())}</script>
      <script type="application/ld+json">
        {JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects/" },
          ])
        )}
      </script>
      <div className="site-wrap page-wrap">
        <HeadlineReveal
          id="projects-h1"
          text="Three projects, written up properly."
          highlight="written up properly."
          className="t-display max-w-[16ch]"
        />
        <p className="prose mt-8">
          Each case study states its constraint, shows the architecture, names the trade-offs, and measures the
          result. Each one also says what I&apos;d do differently.
        </p>

        <div className="mt-16 md:mt-24">
          <FeatureMap />
        </div>

        <div className="mt-16 md:mt-24">
          <WorkShowcase studies={caseStudies} as="h2" />
        </div>

        <section aria-labelledby="atlas-h" className="mt-28">
          <SectionHeading id="atlas-h">Personal project</SectionHeading>
          <p className="prose mt-6">
            <Link to="/projects/atlas/">Atlas</Link>: {atlas.answer}
          </p>
        </section>

        <section aria-labelledby="also-shipped" className="mt-28">
          <SectionHeading id="also-shipped">
            Also shipped
          </SectionHeading>
          <Reveal className="ledger mt-8">
            {alsoShipped.map((a) => (
              <RevealItem key={a.title}>
                <span className="ledger-label">{a.title}</span>
                <span className="ledger-value">{a.line}</span>
              </RevealItem>
            ))}
          </Reveal>
        </section>
      </div>
    </>
  );
}
