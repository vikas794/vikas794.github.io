# AI asset prompts (all optional)

The site works without any of these. Each file you add replaces a drawn fallback.
Drop files in `public/media/`, then list them in `src/content/media.ts`.

**Style bible (paste at the top of every prompt):**
Dark graphite background (#0b0c0e), cool neutral greys, a single hot orange accent (#ff5c28). Thin precise lines, generous empty space, matte, no glow bloom, no text, no logos, no people, no UI screenshots, no stock-footage look. Calm, slow, cinematic. Seamless loop.

## 1. Hero loop: `public/media/hero-loop.mp4`
Spec: 16:9, 1920x1080, 6-8 s, seamless loop, silent, H.264 MP4, under 1.5 MB (compress with HandBrake, CRF 28). Also export a WebM if you can.
Prompt: "Abstract macro animation on a near-black graphite background. A single hair-thin orange light line enters from the left edge, reaches a small glowing point at the left-centre, and splits into dozens of fine grey lines that fan out smoothly to the right edge. Tiny orange pulses of light travel along the lines from the point outward, staggered. Very slow, precise, minimal, matte, shallow depth of field. Locked-off camera. No text, no people, no logos. Seamless 8-second loop."

## 2. Work loops (3 files, 4:3, 1200x900, 5 s, seamless, silent, under 800 KB each)
- `work-fanout.mp4`: "One thin orange fibre-optic strand entering a black frame and splitting into many fine strands that spread to a grid of tiny square nodes on the right, small orange light pulses travelling along them. Graphite background, matte, minimal, locked-off camera, seamless loop."
- `work-pipeline.mp4`: "Abstract data pipeline: three horizontal lanes of small grey rectangular blocks drifting slowly left to right toward a vertical orange gate in the centre; after the gate the blocks turn orange and accelerate sharply. Graphite background, flat, minimal, orthographic view, seamless loop."
- `work-query.mp4`: "Abstract typographic animation, monospace code on a dark graphite panel with no readable brand text: one line of code is crossed out by a thin red strike and replaced beneath by a clean line with a single orange highlighted token. Slow, precise, minimal, seamless loop." (Gemini may garble code text; if so, skip this one, the drawn version is exact.)

## 3. Sound (optional; the site already synthesizes its own ticks, whoosh and chime)
If you want custom files instead, generate with any audio AI, export 44.1 kHz WAV or MP3, under 60 KB each, quiet:
- Tick (hover): "A tiny dry digital click, 30 ms, high pitch, no reverb."
- Packet (click): "A soft rising blip with a faint glassy tail, 150 ms, minimal UI sound, no reverb."
- Whoosh (route change): "A short soft air sweep rising from low to high, 400 ms, muted, no tonal content."
- Chime (intro/sound on): "Three soft sine-wave notes ascending as a major triad, 700 ms, gentle, clean, small room."
Tell me and I will wire the files in place of the synth.
