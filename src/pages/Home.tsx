import Seo from "../seo/Seo";
import {
  personJsonLd,
  websiteJsonLd,
  profilePageJsonLd,
  projectListJsonLd,
  employerOrganizationJsonLd,
  faqPageJsonLd,
} from "../seo/jsonld";
import Film from "../components/film/Film";
import { homeFaqs } from "../content/faq";
import QuickView from "../components/quick/QuickView";

const TITLE = "Vikas Jaiswal | Java Spring Boot Developer in Mumbai";
const DESC =
  "Vikas Jaiswal is a Java Backend Developer in Mumbai with 4+ years building secure Spring Boot backends: REST APIs, JWT, Java 8-25. Azure-certified, open to work.";

// Both views ship in the HTML; the data-view attribute on <html> (set before
// first paint, see index.html) decides which one shows.
export default function Home() {
  return (
    <>
      <Seo title={TITLE} description={DESC} path="/" />
      <script type="application/ld+json">{JSON.stringify(personJsonLd())}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd())}</script>
      <script type="application/ld+json">{JSON.stringify(profilePageJsonLd("/"))}</script>
      <script type="application/ld+json">{JSON.stringify(projectListJsonLd())}</script>
      <script type="application/ld+json">{JSON.stringify(employerOrganizationJsonLd())}</script>
      <script type="application/ld+json">{JSON.stringify(faqPageJsonLd([...homeFaqs]))}</script>
      <div className="fm-view-film">
        <Film />
      </div>
      <div className="fm-view-quick">
        <QuickView />
      </div>
    </>
  );
}
