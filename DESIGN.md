# DESIGN.md — "Signal"

Visual system for the Vikas Jaiswal portfolio. Concept: **one upstream socket, thousands of sessions**. The flagship project (a single market-data socket fanned out to many clients) is the page's visual language: lines that split from a single point, pulses that travel them, a hot signal colour. Product truth lives in `PRD.md`; this file is the look and motion.

## Colour (dark default, light supported)
| Token | Dark | Light | Use |
|---|---|---|---|
| `--paper` | `#0b0c0e` | `#efede8` | Page |
| `--paper-2` | `#131518` | `#e5e2dc` | Raised surfaces, project visuals |
| `--ink` / `--ink-2` / `--ink-3` | `#edece7` / `#b3b5ba` / `#8b8f97` | `#0e0f11` / `#3a3d43` / `#5b5f66` | Text tiers |
| `--rule` | `#23262b` | `#d2cec6` | Hairlines |
| `--accent` | `#ff5c28` | `#c4360c` | The signal: emphasis words, pulses, active states, primary button |
| `--positive` | `#5be08a` | `#17713a` | Availability beacon only |

Accent is rationed: one italic phrase per headline, pulses, links on hover, the primary button. No gradients, no second hue. Contrast is checked ≥ 4.5:1 text / 3:1 UI in both themes.

## Type
- **Display:** Bricolage Grotesque variable (`--font-display`), set condensed via `font-stretch` (78–90%), tight tracking. Carries every heading and the oversized numbers.
- **Emphasis:** Newsreader italic, in the accent colour, for the single human phrase in a heading (`<em>`, `.mark`).
- **Body:** IBM Plex Sans. **Measurements and metadata:** IBM Plex Mono.
- Scale: `.t-mega` (home h1, up to 9.5rem), `.t-display` (page h1), `.t-section`, `.t-title`. No section numbers, no eyebrow labels above headings.

## Layout
`.site-wrap` (max 90rem, fluid `--gutter`), asymmetric 3/9, 5/7, 7/5 splits, hairline-ruled sections, large negative space (`.section` padding up to 11rem). Mobile is composed separately: hero field becomes a band between headline and copy, full-screen menu, stacked showcases.

## Signature elements
1. **SignalField** (`components/signal/SignalField.tsx`): hero canvas. Pulses travel the upstream line and fan out at the socket; lines bend toward and light up near the pointer. Pauses off-screen / hidden; one still frame under reduced motion.
2. **ProjectVisual**: a drawn, looping thumbnail per case study (fan-out lines, a pipeline whose records speed up past an index, a query being parameterised).
3. **Approach statement**: words light up as the paragraph crosses the screen (scroll-linked, `--p`).
4. **Results ledger**: oversized counted numbers, each linked to the case study that proves it and stating its method.

## Motion
Exponential ease-out only (`--ease-expo`). Hero lines rise from masks on load (CSS, runs before JS); showcase media unmask on scroll (`animation-timeline: view()`); hovers draw underlines and step arrows. Smooth scroll (Lenis), custom cursor ring (fine pointers), magnetic primary buttons, View-Transition route and theme changes are kept. `prefers-reduced-motion` rests everything and nothing stays hidden.

## Content rules
Real content only. No invented clients, testimonials or metrics; every result states how it was measured. (No testimonials exist, so there is no testimonial section.)
