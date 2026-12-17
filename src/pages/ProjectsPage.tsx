import Seo from "../seo/Seo";
import { projectListJsonLd, breadcrumbJsonLd } from "../seo/jsonld";
import { alsoShipped } from "../content/projects";
import { works } from "../content/works";
import Reveal, { RevealItem } from "../components/Reveal";
import HeadlineReveal from "../components/HeadlineReveal";
import SectionHeading from "../components/SectionHeading";
import WorkArticle from "../components/work/WorkArticle";

// Three deep entries plus an Also-shipped ledger. Same showcase as Home.
export default function ProjectsPage() {
  return (
    <>
      <Seo
        title="Projects | Vikas Jaiswal · Case Studies"
        description="Backend case studies: market-tick fan-out, healthcare performance, SQL-injection hardening, Atlas and the features I built, each as problem, what I did and result."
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
          text="Everything I built, as case studies."
          highlight="case studies."
          className="t-display max-w-[16ch]"
        />
        <p className="prose mt-8">
          Every card has the same shape: the problem, what I did, and the result where it was measured. The three
          deepest ones have a full write-up, and each says what I'd do differently.
        </p>

        <div className="wk-list mt-16 md:mt-24">
          {works.map((w) => (
            <WorkArticle key={w.id} w={w} as="h2" demo />
          ))}
        </div>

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
