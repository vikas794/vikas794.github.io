# Implementation prompt: rebuild vikas794.github.io from the blueprint

Paste everything below the line into the implementing agent.

---

You are rebuilding the portfolio at https://vikas794.github.io/ from scratch in this repository (`main` branch, currently emptied except `.github/`, `.gitignore`, `public/`).

## Source of truth
- `docs/BLUEPRINT.md` is the full spec: design tokens, routes, copy, case studies, assets, SEO, accessibility, fallbacks. Read it completely before writing code. Follow it exactly; where this prompt and the blueprint disagree, the blueprint wins, except for the three overrides below.
- The previous Astro site is preserved on branch `backup/main-2026-12-19` (also on origin). Use `git show backup/main-2026-12-19:<path>` to read it. Reuse from it ONLY facts and assets, never its design or Astro code.

## Overrides to the blueprint
1. **Prerendering is mandatory.** The blueprint wants crawlable static HTML and a site that reads without JS. A plain Vite SPA does not give that on GitHub Pages. Use React 19 + Vite + TypeScript with a static prerender step (for example `vite-react-ssg`, or a small build script using `react-dom/server`) so `/`, `/resume/` and `/code-architecture/` each ship fully rendered HTML with their own `<title>`, meta, OpenGraph and JSON-LD. Add a `404.html` fallback.
2. **Do not use Astro, Next, or Tailwind.** Vanilla CSS with custom properties only.
3. **Content that must be confirmed with the owner before it ships** (put these in a `docs/OPEN_QUESTIONS.md`, and render the safe wording meanwhile): the measurement methods "load test", "p95", "thread-dump review"; the "4 async worker threads" detail; the "Zero request-thread blocking" claim. Until confirmed, state only the verified figures (+30% throughput, -150ms latency, 2x faster reports, -40% integration time, -80% manual effort) with the neutral label "measured by the owner on the project", and show no thread count.

## Hard rules (from the blueprint section 0, repeated because they are easy to break)
- Role is "Java Spring Boot Backend Developer". Never "Full Stack".
- No AWS certification claims. React is not a listed skill.
- Never name end clients. Employers WEQ Technologies, Medify Nexus, Wipro Pvt Ltd are allowed.
- Never use the words "DDoS", "distributed", "zero-downtime" anywhere (copy, meta, JSON-LD, alt text, code comments that ship).
- No invented numbers. Case Study 3 verification is "static grep plus peer review", never "pentest". Atlas is labelled personal work with no metrics.

## Keep from the old repo (already in `public/`)
- `google55cf3945321b0fe5.html` (Search Console verification) and `30d0ff6a661046118bc260dddce10f28.txt` (IndexNow key): keep at the site root, unchanged.
- `Vikas_Jaiswal_JavaBackendDeveloper.pdf`: serve it at `/assets/Vikas_Jaiswal_JavaBackendDeveloper.pdf` as the blueprint requires.
- Favicons and the portrait images in `public/media` may be reused. The Archivo font and `footer-fan-*.svg` are not part of the new design: remove unused files.
- `.github/workflows/*.yml` still reference the old Astro/pnpm build. Rewrite `deploy.yml` and `ci.yml` for the new build (keep GitHub Pages deploy via Actions, Node 24, pnpm 9, monthly rebuild cron). Drop `seo-health.yml` steps that depend on deleted scripts, or port them.

## Build order (stop and show a screenshot after each stage)
1. Scaffold, design tokens, header, footer/conversion anchor, routes, prerender, deploy workflow. Verify a prerendered build locally.
2. Home: hero + `HeroTelemetryGraphic`, then the three case studies with `TickFanOutGraphic`, `PipelineSplitGraphic`, `QuerySanitizationVisual`, each with a metric strip and a `<details>` code drawer.
3. How I Work, Capability Matrix (5 domains, SVG logos, Core vs Supporting, no React), Experience, Atlas, Also Shipped, Certifications, FAQ (14 Q&As verbatim) with FAQPage JSON-LD.
4. `/resume` (ATS HTML, print CSS, direct PDF download) and `/code-architecture` (8 capability cards).
5. SEO and polish: static `sitemap.xml`, `robots.txt`, per-route meta, Person JSON-LD, 3 OG images (1200x630 PNG), GA4 with the four events, reduced-motion and no-JS and print fallbacks.

## Definition of done
- `pnpm build` succeeds and each route's HTML contains its full content with JS disabled.
- Lighthouse mobile: Performance >= 90, Accessibility >= 95, SEO 100. No layout shift from fonts or SVGs.
- axe finds no serious or critical issues. Contrast >= 4.5:1 on both canvas and slate cards. Touch targets >= 44px on mobile.
- Keyboard-only walkthrough works: skip link, visible focus, drawers, copy-email button.
- Checked at 375, 768, 1024 and 1440px widths, with `prefers-reduced-motion: reduce`, and in print preview.
- A grep for the forbidden words and for any client name returns nothing.
- Report what you did not verify.
