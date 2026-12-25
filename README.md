# Frz (4vill) — personal portfolio and workshop

Live site: https://surajnet4-stack.github.io/frz-site/

The site of **Frz** (handle **4vill**): websites, Minecraft mods, 2D animated Shorts
and tools, built and shipped from India.

## What is inside

- `index.html` — the whole one-page site.
- `css/` — `tokens.css` (design tokens, fonts, shared buttons), `site.css`
  (header, hero, marquee, about, dividers, footer), `projects.css`, `services.css`.
- `js/` — `sound.js` (small WebAudio sounds), `motion.js` (hero canvas, scroll reveal,
  counters, card tilt, cursor glow, sound toggle), `projects.js`, `services.js`.
- `assets/` — self-hosted fonts (Bricolage Grotesque, Space Grotesk, JetBrains Mono)
  and the favicon.

No frameworks, no build step, no external requests. Open `index.html` and it runs.

## Sounds

All sounds are made in code with WebAudio: `tick` (hover), `pop` (click),
`whoosh` (open a project or service link) and `chime` (email copied).
Sound starts only after the first click or tap. The header toggle saves the
choice in `localStorage`. The same sound never plays more than two times in a row.

## How to change prices or links

All text lives in `index.html`. Search for the price (for example `Rs 499`) or the
project name. Each "Get this" button is a `mailto:` link; the service name is in
its `subject`. If you change a price, change it in the visible text, in the
`subject`, and in the `body` of that link.

## Hosting

GitHub Pages, from the `main` branch, root folder.
