# Design: the station board

## Brief

- Subject: Vikas Jaiswal, Java Spring Boot backend developer in Mumbai.
- Audience: recruiters and hiring managers, plus anyone who searches for the name.
- Job of the site: be recognised as the Vikas Jaiswal portfolio, then get a message.
- Language: English only. No Hindi or other Devanagari text, and no wordplay on what the name means.
- Limits: React, Vite and plain CSS. No new dependencies (a test enforces this). No client names.

## Concepts considered

Scores are originality, fit, feasibility, portability (lower portability is better).

| Concept | Anchor | O/F/Fe/P |
|---|---|---|
| **The station board.** The page is a platform on a three-line railway | Mumbai's Western, Central and Harbour lines, and three kinds of traffic: money, data, messages | 5/5/4/1 |
| Release log. The page is one build that ships in stages | how backend work is delivered | 2/3/5/4 |
| Request trace. The page is one HTTP request with timings | backend work | 2/4/5/5 |

The station board wins. It puts the name at the largest size on the page, which is also what search needs.

## Concept card

```
Idea:        Vikas Jaiswal is the station; money, data and messages are the three lines through it.
Metaphor:    a railway station name board and its platform
Signature:   three trains of real payloads run past the board; point at a line and its train brakes
Emotion:     arrival, with things already moving
Motion verb: arrive and depart: slide along a line, brake hard, never bounce
Screenshot:  the yellow board, the portrait on the platform, trains passing behind it
```

## System

- **Palette:** board `#ffc917`, ink `#11161f`, paper `#f5f6f3`, money `#ff6b35`, data `#8fb4ff`,
  messages `#3fd39b`. Yellow belongs to boards only: hero, page titles, contact, 404, brand mark.
- **Buttons:** one main button: ink on light ground, white on dark ground. Never a line colour.
- **Width:** one container, 1280px, for the header, the hero and every section.
- **Header:** Projects, Experience, About, Résumé, Contact, theme. No search.
- **Type:** Overpass (drawn from highway signs) for everything, weight 900 on boards.
  Instrument Serif italic is kept for the one closing line of the statement.
  Prose is 16px or more. 13px is for captions, small labels and code.
- **Shape:** boards have square corners and an ink frame. Cards keep 16px.
- **Motion:** `cubic-bezier(0.16, 1, 0.3, 1)`. Trains 26 to 38 s per loop, hovers 0.35 s, page change 0.45 s.
- **Idle:** the trains keep running. They pause off screen and stop under reduced motion.
- **Page change:** the yellow board is a shared element, so it morphs from one page title to the next.

## Home

```
hero        [VIKAS             portrait]   yellow board
            [JAISWAL           portrait]
            [role, line, actions       ]
            ===train===train===train====   ink track bed, 3 lines
statement   large type on paper
cases       ink band, AI assistant first. Each case hangs from a coloured line and is named by
            its topic: AI assistant, Trading, Healthcare, Security. The diagram runs the full
            width, then the problem beside the figures. No figures: the constraints instead.
            On Home the decisions wait in the drawer.
skills      each skill next to the work that used it. About: the same, by area
experience  one vertical line, one stop per job
atlas       card
certs       plain list
contact     yellow board, three stops, form
footer      ink
```

## Genericness test

- Changed: a two-column hero with a tagline and a boxed graphic. It said what, not who.
- Changed: spinning 3D logo tiles, now flat platform signs.
- Removed: the `{VJ}` intro overlay. It covered content that had already painted.
