# Ship notes

- Run: `pnpm dev` (port 5000). Build: `pnpm build` (Astro, then `src/seo/generate.ts` writes sitemap, robots, llms, feed, ai/*). Preview: `pnpm preview`.
- Deploy: unchanged. Pushing to `main` runs `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages. Nothing has been deployed from this session.
- Content: everything lives in `src/content/*`. Eras and stamp labels live in `src/motion/era.ts`. Tokens are in `src/styles/tokens.css`.
- Not verified: the Formspree form was not submitted live. The OG image is rendered from the hero by `og.mjs`.
- Old React build: backed up outside the repo at `../vikas794.github.io-taste-skill-backup.tgz`.
