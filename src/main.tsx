import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { initAnalytics } from "./lib/analytics";
import type { RouteId } from "./lib/seo";
import "./styles/index.css";

const root = document.getElementById("root");
// Dev server serves an empty shell: no data-route and nothing to hydrate.
const path = location.pathname.replace(/\/$/, "");
const route = (document.documentElement.dataset.route ??
  (path === "/resume" ? "resume" : path === "/code-architecture" ? "code-architecture" : "home")) as RouteId;

if (root) {
  const app = (
    <StrictMode>
      <App route={route} />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

initAnalytics();

// Print / Save as PDF must reveal every drawer and FAQ answer, even when the
// browser does not support ::details-content. State is restored after printing.
const printOpened = new Set<HTMLDetailsElement>();
function openAllDetails() {
  printOpened.clear();
  document.querySelectorAll<HTMLDetailsElement>("details").forEach((details) => {
    if (!details.open) {
      details.open = true;
      printOpened.add(details);
    }
  });
}
function restoreDetails() {
  printOpened.forEach((details) => {
    details.open = false;
  });
  printOpened.clear();
}
window.addEventListener("beforeprint", openAllDetails);
window.addEventListener("afterprint", restoreDetails);
