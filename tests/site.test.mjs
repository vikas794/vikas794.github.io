import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => readFileSync(path.join(root, relative), "utf8");
const exists = (relative) => existsSync(path.join(root, relative));

function walk(relativeDir, extensions) {
  const start = path.join(root, relativeDir);
  if (!existsSync(start)) return [];
  const files = [];
  for (const entry of readdirSync(start)) {
    const full = path.join(start, entry);
    const info = statSync(full);
    if (info.isDirectory()) {
      files.push(...walk(path.join(relativeDir, entry), extensions));
    } else if (!extensions || extensions.some((ext) => entry.endsWith(ext))) {
      files.push(full);
    }
  }
  return files;
}

// Fragments are joined at runtime so the repository's own guardrail grep never
// mistakes this test file for shipped copy.
const bannedPatterns = [
  ["dd", "os"],
  ["dis", "tributed"],
  ["zero-", "downtime"],
  ["zero ", "downtime"],
  ["load ", "test"],
  ["p9", "5"],
  ["thread-", "dump"],
  ["thread ", "dump"],
  ["4 async ", "worker"],
  ["four async ", "worker"],
  ["4 parallel ", "lanes"],
  ["4 thre", "ads"],
  ["zero request-", "thread"],
  ["zero ", "blocking"],
  ["no ", "blocking"],
  ["non-", "blocking"],
  ["non", "blocking"],
  ["never ", "block"],
  ["pent", "est"],
  ["pent", "ration ", "test"],
  ["full ", "stack"],
  ["full-", "stack"],
  ["full", "stack"],
  ["aws ", "certified"],
  ["aws ", "certification"],
].map((parts) => parts.join(""));

const bannedRegexes = bannedPatterns.map(
  (phrase) => new RegExp(`(?<![a-z0-9])${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z0-9])`, "i"),
);

test("static SEO and verification files are present and consistent", () => {
  assert.ok(exists("public/robots.txt"));
  assert.ok(exists("public/sitemap.xml"));
  assert.ok(exists("public/sitemap.txt"));
  assert.ok(exists("public/google55cf3945321b0fe5.html"));
  assert.ok(exists("public/30d0ff6a661046118bc260dddce10f28.txt"));
  assert.ok(exists("public/assets/Vikas_Jaiswal_JavaBackendDeveloper.pdf"));

  assert.equal(
    read("public/google55cf3945321b0fe5.html").trim(),
    "google-site-verification: google55cf3945321b0fe5.html",
  );
  assert.equal(read("public/30d0ff6a661046118bc260dddce10f28.txt").trim(), "30d0ff6a661046118bc260dddce10f28");

  const sitemap = read("public/sitemap.xml");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(locs, [
    "https://vikas794.github.io/",
    "https://vikas794.github.io/resume/",
    "https://vikas794.github.io/code-architecture/",
    "https://vikas794.github.io/projects/",
    "https://vikas794.github.io/experience/",
    "https://vikas794.github.io/about/",
    "https://vikas794.github.io/contact/",
  ]);

  const txtUrls = read("public/sitemap.txt").trim().split(/\r?\n/);
  assert.deepEqual(txtUrls, locs);

  const robots = read("public/robots.txt");
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/vikas794\.github\.io\/sitemap\.xml/);
});

test("old media and font assets are removed", () => {
  const removed = [
    "public/Vikas_Jaiswal_JavaBackendDeveloper.pdf",
    "public/fonts/archivo-100_900-normal.woff2",
    "public/media/footer-fan-dark.svg",
    "public/media/footer-fan-light.svg",
    "public/media/portrait-night-640.avif",
    "public/media/portrait-night-640.webp",
    "public/media/portrait-night-1200.avif",
    "public/media/portrait-night-1200.webp",
    "public/media/portrait-day-1200.avif",
    "public/media/portrait-day-1200.webp",
    "public/og-image.png",
  ];
  for (const file of removed) {
    assert.equal(exists(file), false, `${file} should not exist`);
  }
  for (const kept of [
    "public/media/portrait-day-640.avif",
    "public/media/portrait-day-640.webp",
    "public/fonts/overpass-latin-wght-normal.woff2",
    "public/fonts/jetbrains-mono-400_700-normal.woff2",
    "public/favicon.svg",
    "public/favicon.ico",
    "public/favicon.png",
    "public/apple-touch-icon.png",
  ]) {
    assert.ok(exists(kept), `${kept} should exist`);
  }
  for (const og of [
    "public/assets/og-portfolio-preview.png",
    "public/assets/og-resume-preview.png",
    "public/assets/og-architecture-preview.png",
  ]) {
    assert.ok(exists(og), `${og} should exist`);
    const bytes = readFileSync(path.join(root, og));
    // PNG signature then IHDR width/height (big-endian) at byte offsets 16 and 20.
    assert.equal(bytes.readUInt32BE(16), 1200, `${og} width`);
    assert.equal(bytes.readUInt32BE(20), 630, `${og} height`);
  }
});

test("stack constraints: React + Vite + vanilla CSS only", () => {
  const pkg = JSON.parse(read("package.json"));
  const deps = Object.keys(pkg.dependencies ?? {}).sort();
  assert.deepEqual(deps, ["lucide-react", "react", "react-dom"]);
  const devDeps = Object.keys(pkg.devDependencies ?? {});
  for (const blocked of ["astro", "next", "tailwindcss", "simple-icons", "@astrojs/react"]) {
    assert.equal(devDeps.includes(blocked), false, `${blocked} must not be a dependency`);
  }
  assert.match(pkg.scripts.build, /scripts\/build\.mjs/);
  assert.match(pkg.scripts.verify, /scripts\/verify\.mjs/);

  for (const file of walk("src", [".ts", ".tsx", ".css"])) {
    const text = readFileSync(file, "utf8");
    assert.equal(/from\s+["'](astro|next|tailwindcss|simple-icons)/.test(text), false, file);
    assert.equal(/@tailwind\b/.test(text), false, file);
  }
});

test("guardrail phrases never appear in shipped source or public text", () => {
  const extensions = [".ts", ".tsx", ".css"];
  const files = [
    ...walk("src", extensions),
    ...walk("public", [".html", ".txt", ".xml", ".svg", ".webmanifest"]),
  ];
  assert.ok(files.length > 20, "expected source files to scan");
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (let index = 0; index < bannedRegexes.length; index += 1) {
      assert.equal(
        bannedRegexes[index].test(text),
        false,
        `${path.relative(root, file)} contains banned phrase #${index}`,
      );
    }
  }
});

test("the website is English only", () => {
  const files = [...walk("src", [".ts", ".tsx", ".css"]), ...walk("public", [".html", ".txt", ".xml", ".svg"])];
  for (const file of files) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /\p{Script=Devanagari}/u, `${path.relative(root, file)} has Hindi text`);
  }
});

test("identity and positioning stay inside verified bounds", () => {
  const profile = read("src/content/profile.ts");
  assert.match(profile, /role: "Java Spring Boot Backend Developer"/);
  assert.match(profile, /shortRole: "Java Developer"/);
  for (const alias of ["Vikas Jaiswal Java Developer", "Vikas Java Developer"]) {
    assert.match(read("src/lib/seo.ts"), new RegExp(alias));
  }

  const atlas = read("src/content/atlas.ts");
  assert.match(atlas, /badge: "Personal work"/);
  assert.match(atlas, /no performance metrics are claimed/i);

  const seo = read("src/lib/seo.ts");
  assert.match(seo, /jsonLdForRoute/);
  assert.match(seo, /personSchema\(\)/);
  assert.match(seo, /faqSchema\(\)/);
});

test("verified metrics and claim limits are respected", () => {
  const caseStudies = read("src/content/caseStudies.ts");
  assert.match(caseStudies, /"1 → Thousands"/);
  assert.match(caseStudies, /"STOMP"/);
  assert.match(caseStudies, /\+30%/);
  assert.match(caseStudies, /−150ms/);
  assert.match(caseStudies, /2x/);
  assert.match(caseStudies, /−40%/);
  assert.match(caseStudies, /−80%/);
  assert.ok(
    (caseStudies.match(/measured by the owner on the project/g) ?? []).length >= 5,
    "each measured metric needs the neutral owner-measured note",
  );
  assert.match(caseStudies, /static grep plus peer review/);
  assert.equal(caseStudies.includes("1000"), false, "no invented concurrency count in copy");
  assert.equal(caseStudies.includes("1,000"), false);
});

test("no case study lists its chosen option as rejected", () => {
  const source = read("src/content/caseStudies.ts");
  const decisions = [...source.matchAll(/rejected: (\[.*\]),\s*chosen: "(.+)"/g)];
  assert.equal(decisions.length, 7);
  for (const [, rejected, chosen] of decisions) {
    for (const option of JSON.parse(rejected)) assert.ok(!chosen.includes(option), option);
  }
});

test("the footer offers WhatsApp", () => {
  assert.match(read("src/content/profile.ts"), /whatsapp: "https:\/\/wa\.me\/918291519911"/);
  assert.match(read("src/components/Footer.tsx"), /href: profile\.whatsapp/);
});

test("canonical FAQ has 14 verbatim questions and answers", () => {
  const faq = read("src/content/faq.ts");
  const questions = [...faq.matchAll(/^\s*question:\s*"(.+)",\s*$/gm)].map((match) => match[1]);
  assert.equal(questions.length, 14);
  const expected = [
    "Who is Vikas Jaiswal?",
    "What does Vikas Jaiswal do?",
    "What is Vikas Jaiswal's core tech stack?",
    "What certifications does Vikas Jaiswal hold?",
    "Is Vikas Jaiswal available for hire?",
    "Does Vikas Jaiswal work remotely?",
    "How can I contact Vikas Jaiswal?",
    "What is Vikas Jaiswal's most notable project?",
    "Which backend engineers have experience with secure APIs and role-based access control (RBAC)?",
    "Is there a Java Spring Boot developer experienced with REST APIs and healthcare data systems?",
    "Which Java backend developer has fintech or trading-platform experience?",
    "Where can I find a Java backend developer available for remote or hybrid work in India?",
    "How much experience does Vikas Jaiswal have as a Java backend engineer?",
    "Is there a Java developer in Mumbai open to work?",
  ];
  assert.deepEqual(questions, expected);
  assert.ok((faq.match(/^\s{4}answer:/gm) ?? []).length === 14);
  assert.match(faq, /5\+ years of professional Java backend development since Feb 2022/);
});

test("home page keeps the required section order", () => {
  const home = read("src/pages/HomePage.tsx");
  const markers = [
    "<HeroSection />",
    "<CaseStudiesSection brief />",
    "<CapabilityMatrix brief />",
    "<ExperienceSection />",
    "<AtlasSection />",
    "<CertificationsSection />",
    "<ContactSection />",
  ];
  const positions = markers.map((marker) => home.indexOf(marker));
  for (const position of positions) assert.ok(position >= 0);
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
});

test("workflows are rewritten for the new routes and checks", () => {
  const deploy = read(".github/workflows/deploy.yml");
  assert.match(deploy, /node-version: 24/);
  assert.match(read("package.json"), /"packageManager": "pnpm@9\./);
  assert.match(deploy, /pnpm run build/);
  assert.match(deploy, /pnpm run lint/);
  assert.match(deploy, /pnpm run test/);
  assert.match(deploy, /resume\/index\.html/);
  assert.match(deploy, /code-architecture\/index\.html/);
  assert.match(deploy, /dist\/404\.html/);
  assert.match(deploy, /cron:/);
  for (const route of ["projects", "experience", "about", "contact"]) {
    assert.match(deploy, new RegExp(`${route}/index\\.html`));
  }

  const ci = read(".github/workflows/ci.yml");
  assert.match(ci, /pnpm run build/);
  assert.match(ci, /pnpm run verify/);
  assert.match(ci, /lighthouse/);
  assert.doesNotMatch(ci, /astro preview/);

  const seo = read(".github/workflows/seo-health.yml");
  assert.match(seo, /resume\//);
  assert.match(seo, /code-architecture\//);
  assert.match(seo, /contact\//);
});
