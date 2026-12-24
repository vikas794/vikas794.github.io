import type { ReactNode } from "react";
import { AmbientEffects } from "./components/AmbientEffects";
import { CommandPalette } from "./components/CommandPalette";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import type { RouteId } from "./lib/seo";
import { CodeArchitecturePage } from "./pages/CodeArchitecturePage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ResumePage } from "./pages/ResumePage";
import { AboutPage, ContactPage, ExperiencePage, ProjectsPage } from "./pages/SubPages";

function shell(route: RouteId, page: ReactNode) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header route={route} />
      <div className="page-offset">{page}</div>
      <Footer route={route} />
      <CommandPalette />
      <AmbientEffects />
    </>
  );
}

export function App({ route }: { route: RouteId }) {
  if (route === "resume") return shell(route, <ResumePage />);
  if (route === "code-architecture") return shell(route, <CodeArchitecturePage />);
  if (route === "not-found") return shell(route, <NotFoundPage />);
  if (route === "projects") return shell(route, <ProjectsPage />);
  if (route === "experience") return shell(route, <ExperiencePage />);
  if (route === "about") return shell(route, <AboutPage />);
  if (route === "contact") return shell(route, <ContactPage />);
  return shell("home", <HomePage />);
}
