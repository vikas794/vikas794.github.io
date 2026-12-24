import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { jsonLdForRoute, routeCanonical, routeMeta, SITE_NAME, type RouteId } from "./lib/seo";

export const ROUTES: Array<{ id: RouteId; outFile: string }> = [
  { id: "home", outFile: "index.html" },
  { id: "projects", outFile: "projects/index.html" },
  { id: "experience", outFile: "experience/index.html" },
  { id: "about", outFile: "about/index.html" },
  { id: "contact", outFile: "contact/index.html" },
  { id: "resume", outFile: "resume/index.html" },
  { id: "code-architecture", outFile: "code-architecture/index.html" },
  { id: "not-found", outFile: "404.html" },
];

export function routeHead(route: RouteId) {
  const meta = routeMeta[route];
  return {
    ...meta,
    siteName: SITE_NAME,
    canonical: routeCanonical[route],
    jsonLd: jsonLdForRoute(route),
  };
}

export function render(route: RouteId): string {
  return renderToString(createElement(App, { route }));
}
