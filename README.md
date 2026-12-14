# Coffee Knowledge Talks

A polished static educational website exploring coffee as a **plant**, as **agriculture**, and as a **process**, plus a **Videos** page with the Coffee Knowledge Talks short videos. Content is reorganized from Cafe Imports educational decks into readable web chapters (not slide dumps).

Live site: https://sudhasb4u-bot.github.io/coffee-knowledge-talks/

Every cup has a story!

## Stack

- [Vite](https://vitejs.dev/) + vanilla HTML / CSS / JS
- Multi-page static site (`index`, `plant`, `agriculture`, `process`, `videos`, `about`)

## Requirements

- Node.js 18+ (recommended)
- npm

## Setup & run

```bash
cd coffee-knowledge-talks
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173/coffee-knowledge-talks/`).

## Build

```bash
npm run build
```

Output lands in `dist/`. Preview the production build with:

```bash
npm run preview
```

## Site structure

| Page | Path | Contents |
|------|------|----------|
| Home | `/` / `index.html` | Hero, intro, three pillar cards, featured videos |
| Plant | `plant.html` | Taxonomy & anatomy, Arabica vs canephora, speciation, variety groups, geography; videos: plant growth stages, beans are seeds, Arabica vs Robusta |
| Agriculture | `agriculture.html` | Accordion chapters: history, stats, soil, growth stages, yearly tasks, farming systems, climate/pests; videos: Kaldi and the Dancing Goats, The Coffee Ban, plant growth stages |
| Process | `process.html` | Processing definitions, washed/honey/natural, fermentation, drying, milling; videos: washed, natural, honey, Monsooned Malabar, Kopi Luwak |
| Videos | `videos.html` | All 13 Coffee Knowledge Talks videos |
| About | `about.html` | About the author |

Shared assets: `css/styles.css`, `js/main.js`, `public/` (logo, favicons, `videos/`).

## Videos

Videos in `public/videos/` are web-compressed copies (H.264/AAC, 720x1280, faststart) of the finished Coffee Knowledge Talks Reels, each with a poster JPG.

## Design

Warm coffee palette — deep brown `#3C2415`, mid brown `#6F4E37`, cream `#F5F0E8`, soft gold accents — with Fraunces + Source Sans 3 typography and a responsive layout.

## Source materials

Markdown extracts on the box under `/workspace/coffee-site/`:

- `Coffee_Is_A_Plant_v1.0.md`
- `Coffee_Is_A_Plant_v1.0.pptx`
- `Coffee_Is_Agriculture_v1.0.md`
- `Coffee_Is_A_Process_v1.0.md`

Original presentations credit Cafe Imports education (`education@cafeimports.com`).
