import { profile } from "../content/profile";
import { caseStudies } from "../content/projects";
import { atlas } from "../content/atlas";

export interface RouteMeta { title: string; description: string; noindex?: boolean }
export interface AppRoute { path: string; meta: RouteMeta }

const base = profile.name;
const role = profile.titleLong;

// One array feeds the pages' <head>, the sitemap and llms.txt.
export const routes: AppRoute[] = [
  { path: "/", meta: { title: `${base} | ${role}`, description: `${base}, ${role}: ${profile.experienceYears}+ years building secure, scalable enterprise systems. Java 8-25, REST APIs, JWT.` } },
  { path: "/about/", meta: { title: `About | ${base} · Java Backend Developer`, description: `How ${base} works: API design, security, performance and team opinions from ${profile.experienceYears}+ years of backend work.` } },
  { path: "/experience/", meta: { title: `Experience | ${base} · Java Developer`, description: `Experience at WEQ Technologies, Medify Nexus and Wipro: real-time trading, healthcare data and enterprise backends.` } },
  { path: "/projects/", meta: { title: `Projects | ${base} · Case Studies`, description: `Three backend case studies: market-tick fan-out, healthcare performance and SQL-injection hardening.` } },
  ...caseStudies.map((c): AppRoute => ({
    path: `/projects/${c.slug}/`,
    meta: { title: `${c.title} | ${base}`.length <= 60 ? `${c.title} | ${base}` : c.title, description: c.metaDescription },
  })),
  { path: "/projects/atlas/", meta: { title: `Atlas | ${base}`, description: atlas.metaDescription } },
  { path: "/resume/", meta: { title: `Résumé | ${base} · Java Developer`, description: `Résumé of ${base}, ${role}. Download the PDF or read the HTML version.` } },
  { path: "/contact/", meta: { title: `Contact | ${base} · Open to Work`, description: `${base} is open to backend roles (remote/hybrid, Mumbai). Email, LinkedIn, GitHub, WhatsApp, Telegram.` } },
  { path: "*", meta: { title: `Not found | ${base}`, description: "This page does not exist.", noindex: true } },
];

export function expandRoutes(): string[] {
  return routes.filter((r) => r.path !== "*").map((r) => r.path);
}
export function metaFor(path: string): RouteMeta {
  return (routes.find((r) => r.path === path) ?? routes.at(-1)!).meta;
}
