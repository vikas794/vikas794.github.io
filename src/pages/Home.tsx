import Seo from "../seo/Seo";
import {
  personJsonLd,
  websiteJsonLd,
  profilePageJsonLd,
  projectListJsonLd,
  employerOrganizationJsonLd,
} from "../seo/jsonld";
import { caseStudies } from "../content/projects";
import Hero from "../components/doc/Hero";
import Approach from "../components/doc/Approach";
import ScrollScene from "../components/signal/ScrollScene";
import WorkShowcase from "../components/doc/WorkShowcase";
import ProofStrip from "../components/doc/ProofStrip";
import Expertise from "../components/doc/Expertise";
import WorkHistory from "../components/doc/WorkHistory";
import ClosingCta from "../components/doc/ClosingCta";
import SectionHeading from "../components/SectionHeading";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const TITLE = "Vikas Jaiswal | Java Spring Boot Backend Developer";
const DESC =
  "Vikas Jaiswal is a Java Backend Developer in Mumbai with 4+ years building secure Spring Boot backends: REST APIs, JWT, Java 8-25. Azure-certified, open to work.";

export default function Home() {
  return (
    <>
      <Seo title={TITLE} description={DESC} path="/" />
      <script type="application/ld+json">{JSON.stringify(personJsonLd())}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd())}</script>
      <script type="application/ld+json">{JSON.stringify(profilePageJsonLd("/"))}</script>
      <script type="application/ld+json">{JSON.stringify(projectListJsonLd())}</script>
      <script type="application/ld+json">{JSON.stringify(employerOrganizationJsonLd())}</script>
      <Hero />
      <Approach />
      <ScrollScene />
      <section id="work" aria-labelledby="selected-work" className="section section-ruled">
        <div className="site-wrap">
          <SectionHeading
            id="selected-work"
            action={
              <Link to="/projects/" className="text-link group">
                All projects
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          >
            Selected work
          </SectionHeading>
          <WorkShowcase studies={caseStudies.filter((c) => c.featured)} />
        </div>
      </section>
      <ProofStrip />
      <Expertise />
      <WorkHistory />
      <ClosingCta />
    </>
  );
}
