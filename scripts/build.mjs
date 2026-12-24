import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

function findEntry(manifest) {
  const entries = Object.values(manifest).filter((entry) => entry.isEntry);
  const entry = entries.find((item) => item.name === "app" || item.src === "src/main.tsx") ?? entries[0];
  if (!entry) throw new Error("Could not find the client entry in Vite's manifest.");
  return entry;
}

function buildHtml({ route, routeMeta, html, entry, cssFiles }) {
  const cssLinks = [...cssFiles]
    .map((file) => `    <link rel="stylesheet" href="/${file}" />`)
    .join("\n");

  const jsonLd = routeMeta.jsonLd
    .map((block) => `    <script type="application/ld+json">${block}</script>`)
    .join("\n");

  const title = escapeHtml(routeMeta.title);
  const description = escapeHtml(routeMeta.description);
  const canonical = escapeHtml(routeMeta.canonical);
  const ogImage = escapeHtml(routeMeta.ogImage);
  const ogImageAlt = escapeHtml(routeMeta.ogImageAlt);
  const robots = escapeHtml(routeMeta.robots);
  const siteName = escapeHtml("Vikas Jaiswal — Java Spring Boot Backend Developer");
  const entryFile = escapeHtml(entry.file);

  return `<!doctype html>
<html lang="en" data-route="${route.id}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="${robots}" />
    <meta name="author" content="Vikas Jaiswal" />
    <meta name="color-scheme" content="light dark" />
    <meta name="theme-color" content="#f8fafc" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
    <link rel="preload" href="/fonts/overpass-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/jetbrains-mono-400_700-normal.woff2" as="font" type="font/woff2" crossorigin />
${cssLinks}
    <link rel="modulepreload" href="/${entryFile}" crossorigin />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${siteName}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${ogImageAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="${ogImageAlt}" />
    <script>document.documentElement.classList.add("js");(function(){try{var s=localStorage.getItem("theme");if(s==="dark"||(s!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})();</script>
${jsonLd}
  </head>
  <body>
    <div id="root">${html}</div>
    <script type="module" src="/${entryFile}" crossorigin></script>
  </body>
</html>
`;
}

async function main() {
  const started = Date.now();

  await build({ root, configFile: path.join(root, "vite.config.ts"), logLevel: "warn" });
  await build({ root, configFile: path.join(root, "vite.ssr.config.ts"), logLevel: "warn" });

  const manifestPath = path.join(distDir, ".vite", "manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const entry = findEntry(manifest);
  const cssFiles = new Set(entry.css ?? []);
  for (const item of Object.values(manifest)) {
    if (typeof item.file === "string" && item.file.endsWith(".css")) cssFiles.add(item.file);
  }
  if (cssFiles.size === 0) throw new Error("No CSS asset found in Vite's manifest.");
  if (!(await exists(path.join(distDir, entry.file)))) throw new Error(`Client entry ${entry.file} is missing.`);

  const ssrModule = await import(`${pathToFileURL(path.join(ssrDir, "entry-server.js")).href}?t=${Date.now()}`);
  const { ROUTES, render, routeHead } = ssrModule;

  for (const route of ROUTES) {
    const routeMeta = routeHead(route.id);
    const html = render(route.id);
    const document = buildHtml({ route, routeMeta, html, entry, cssFiles });
    const outPath = path.join(distDir, route.outFile);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, document, "utf8");
    console.log(`  prerendered ${route.id.padEnd(18)} -> dist/${route.outFile} (${(document.length / 1024).toFixed(1)} kB)`);
  }

  // The manifest is only needed during this build.
  await rm(path.join(distDir, ".vite"), { recursive: true, force: true });

  const required = [
    "index.html",
    "404.html",
    "projects/index.html",
    "experience/index.html",
    "about/index.html",
    "contact/index.html",
    "resume/index.html",
    "code-architecture/index.html",
    "sitemap.xml",
    "sitemap.txt",
    "robots.txt",
    "favicon.ico",
    "favicon.svg",
    "favicon.png",
    "apple-touch-icon.png",
    "google55cf3945321b0fe5.html",
    "30d0ff6a661046118bc260dddce10f28.txt",
    "assets/Vikas_Jaiswal_JavaBackendDeveloper.pdf",
    "assets/og-portfolio-preview.png",
    "assets/og-resume-preview.png",
    "assets/og-architecture-preview.png",
    "media/portrait-day-640.avif",
    "media/portrait-day-640.webp",
    "fonts/overpass-latin-wght-normal.woff2",
    "fonts/jetbrains-mono-400_700-normal.woff2",
  ];
  for (const file of required) {
    if (!(await exists(path.join(distDir, file)))) {
      throw new Error(`Build output is missing dist/${file}`);
    }
  }

  const sitemap = await readFile(path.join(distDir, "sitemap.xml"), "utf8");
  const locCount = (sitemap.match(/<loc>/g) ?? []).length;
  if (locCount !== 7) throw new Error(`sitemap.xml must contain 7 URLs, found ${locCount}`);

  console.log(`build complete in ${((Date.now() - started) / 1000).toFixed(1)}s`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
