# DESIGN.md: Release notes

Portfolio of Vikas Jaiswal, Java backend developer in Mumbai. Rebuilt on Astro with a GSAP and Lenis motion engine (`src/engine`).

## Brief
- **Subject:** Vikas Jaiswal, Java and Spring Boot backend developer, four years across trading, healthcare and enterprise systems.
- **Audience:** recruiters and hiring managers, then engineers who check the claims.
- **Job:** get an email about a backend role. Every page ends on "Email Vikas".
- **Real content only:** everything comes from `src/content`. No client names, no invented metrics. Client code is private, so case studies show simplified excerpts.

## Concept card
```
Idea:        Vikas (विकास) means "development". The site is his release notes: four years as three tagged releases.
Anchor:      his own name, and that his career already sorts into Shipped, Improved and Hardened (Added, Changed, Security).
Metaphor:    git log and CHANGELOG.md, newest first. Unreleased sits at the foot as the call to action.
Signature:   the version driver. One variable, scroll position through the release notes, sets the version stamp,
             the page ground and the ink through one attribute on <html>. The ground steps down cobalt, chalk, concrete, ink.
Emotion:     precise and a little loud at first, then calm and trustworthy.
Motion verb: tick. Digits step like an odometer, blocks land and stay, the curtain is a checkout.
Screenshot:  VIKAS in white expanded type on cobalt, version stamp v3.0 in the corner, the gloss "n. development" beneath.
```
Swap test: another developer's page cannot use the name gloss, and the three-release structure is his real career.

## Palette (one era per release)
| Role | Now (v3) | v2 | v1 | Unreleased |
|---|---|---|---|---|
| ground | #1D3BFF cobalt | #BCCBF6 chalk | #DDE0E4 concrete | #0B0F14 ink |
| ink | #FFFFFF | #0B0F14 | #0B0F14 | #F2F4F7 |
| muted | #D6DDFF | #2F3A52 | #3B4452 | #A4ADBA |
| accent | #FFE45C | #1D3BFF | #1D3BFF | #FFE45C |
Pure black and white are allowed. Era colours are set by `html[data-era]`, registered with `@property` so the ground tweens. Without JS or under reduced motion each section paints its own era.

## Type
- Display and text: **Archivo** variable (width 62 to 125, weight 100 to 900). Display is expanded 800 at mega size, text is normal width 400.
- Mono: **JetBrains Mono** for version labels, categories, code and dates.
- No Devanagari face: the gloss says "Vikas is Hindi for development" in plain Latin, so no extra font loads.
- Fluid scale in `tokens.css`; display tracking -0.04em, leading 0.86.

## Layout
12 columns, fluid gutter, text hangs from columns 1, 5 and 9. Section families used once each on home: poster hero, index list, release notes (sticky version column plus changelog), dependency list, statement and footer finale.
Fixed UI: name top-left, nav top-right, version stamp bottom-left. The frame steps aside while scrolling down.

## Motion language
- Easing: the engine's `ease` (expo out, expo in-out). Hovers 0.25 to 0.5 s, reveals about 1.2 s, curtain 0.9 s each way.
- One treatment per role: nav draws an underline, buttons fill from the pointer's side, work rows flood to ink and slide, with the engine cursor labelled "Read"; inline links rise to a band.
- Idle: the hero name leans a few pixels toward the pointer and drifts on a slow clock; the stamp carries a real uptime counter for the tab. Both stop off screen, and the drift stops under reduced motion.
- Page transition: "checkout". A panel wipes up carrying the destination path in mono, then lifts off.
- Reduced motion: native scroll, no reveals, no curtain theatrics, every era painted statically.

## Pages
`/` home, `/experience/` full release notes, `/projects/` index, `/projects/<slug>/` three case studies and Atlas, `/about/`, `/resume/`, `/contact/`, `404`.

## Decisions
- No WebGL: the concept is typographic and a canvas would add weight for no meaning.
- No stock or generated imagery. The portrait is the owner's own.
- The cursor follower only appears over work rows, the email link and next-project links, labelled Read, Write or Next. The native cursor is never hidden.
- Page transition label: the destination slug in a signal-yellow panel, headed by `$ git checkout`.
- Loader: counts 0 to 3 in tenths and lands on v3.0, exactly where the fixed stamp sits.
