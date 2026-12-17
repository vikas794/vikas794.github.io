# DESIGN.md — "How does this work?"

Visual system for the Vikas Jaiswal portfolio. The page is a short film about one habit: wanting to know how things work, then making them work in production. A hiring manager should leave with three facts: what he builds, that it is measured, and how to reach him.

## Story (home, in order)
1. **Opening** — "How does this work?" types in; a sketched question mark gives way to a solid isometric block (the answer) with an unfinished dashed block above it. Small blocks stream into it (many requests, one answer). Under the headline: name, role, city, availability beacon, three measured results.
2. **Who** — portrait behind the words, drifting slower than the page.
3. **Follow one request** — a glowing packet rides a rail through six checkpoints (rate limit, role check, read-only query, field encryption, live fan-out). A request log mirrors it on desktop.
4. **Work** — one case-study card each, stacked; each pins and the next slides over it.
5. **Next** — what he wants to own: the shape of a system.
6. **Quick answers** — plain Q&A for people and answer engines (also FAQPage JSON-LD).
7. **Contact** — the email address is the closing headline.

## Colour (60-30-10)
Dark default, light supported. **60%** page (`--bg`), **30%** surfaces and text tiers (`--surface`, `--text`, `--mute`, `--line`), **10%** accent (`--build`, periwinkle in dark, royal blue in light). Semantic tones used on cards and trace stops only where they carry meaning: `--data` (flow, live), `--warn` (validation), `--stop` (limits, encryption). Contrast is checked at 7:1 or better for body and labels.

## Type
Sora variable for everything (700 for headings, tight tracking). Caveat for the hand-written labels (Problem / What I did / Result, trace tags). Monospace only for code and the request log. Headings are the same weight on every page.

## Motion (every motion answers a question)
- Orientation: a reading-progress hairline; the chapter dots; headings arrive as they enter.
- Story: typed headline, sketch-to-solid block, stacked cards that fall back, the packet on the rail.
- Feedback: hover lifts, arrows that step forward, a rail on hovered rows, the closing button leaning toward the pointer, the 3D block turning toward the cursor.
- Everything is CSS scroll-driven where possible (no scroll handlers except the trace). `prefers-reduced-motion` rests all of it and nothing is ever hidden without JS.

## Layout
`.fm-wrap` (max 75rem, fluid gutter), one idea per screen, generous space. Phones: bottom action bar, no hover-only content, type scales with `clamp`.

## Content rules
Real content only. No invented clients, testimonials or metrics; every result says how it was measured. Capability-level wording: no client names, no task or line counts (see `PRD.md`).
