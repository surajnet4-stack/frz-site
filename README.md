# Frz (4vill) — night workshop

Live site: https://surajnet4-stack.github.io/frz-site/

The site of **Frz** (handle **4vill**), built and shipped from India.
It has three pages: home (index.html), work (work.html) and deals (deals.html).
He sells **business apps, automations, websites and tools**. One-page gym or shop
website: Rs 499, first month free, then Rs 100 per change, no monthly fee.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page (hero, marquee, about). Built from parts; safe to edit, but the data below is easier. |
| `work.html` | Work page: project cards, filters, the project search and the "Next up" list. Built from parts. |
| `deals.html` | Deals page: prices, services and contact. Built from parts. |
| `build.mjs` | Builds the three pages from the `src/` partials. |
| `src/` | Partial HTML files (head, header, home, work, deals, footer). |
| `js/data.js` | **Edit this first.** Social links, the project list, project status and the "Next up" list. |
| `js/i18n.js` | English text + the language engine (9 languages). |
| `js/lang/*.js` | Hindi, Spanish, French, German, Portuguese, Russian, Japanese, Arabic. Loaded only when picked. |
| `js/projects.js` | Builds the project cards, filter tabs, detail view and "Next up" list from `js/data.js`. |
| `js/motion.js` | Hero canvas, scroll reveal, counters, card tilt, cursor glow, sound switch, re-scan after filters. |
| `js/app.js` | Theme switcher, language switcher, Discord buttons, toast, footer year. |
| `js/sound.js` | Small code-made sounds (WebAudio). No files. |
| `js/services.js` | "Copy email" button. |
| `css/tokens.css` | Colours + the 5 themes: Night (default), Light, CRT, Ocean, Sunset. |
| `css/site.css`, `css/projects.css`, `css/services.css` | Layout and the hand-drawn project art. |
| `css/features.css` | Header tools, filters, status badges, detail dialog, "Next up", toast, accents. |
| `assets/gifs/` | Four tiny self-made animated SVG accents (lamp, pixel skyline, terminal, bars). |
| `assets/favicon.svg` | Favicon. |

No frameworks, no heavy libraries. Run `node build.mjs` to build the pages from the `src/` partials. Then open `index.html` in a browser.

## Pages

`node build.mjs` builds three pages from the `src/` partials:

- `index.html` — home: hero, marquee and about.
- `work.html` — work: project cards, status filter tabs, the project search box and the "Next up" list.
- `deals.html` — deals: prices, services and contact.

The nav in the header links Home to `index.html`, Work to `work.html` and Deals to `deals.html`.

The work page has a search box. It filters the cards by name, tag or text.

Secret features (Easter eggs): type the Konami code (up, up, down, down, left, right, left, right) or click the brand mark 5 times. The notes are translated by the `secret.konami` and `secret.brand` keys.

## 1. Discord link — one place

Open `js/data.js` and find:

```js
contact: {
  email: "suraj.net4@gmail.com",
  github: "https://github.com/surajnet4-stack",
  discord: "#"        // <-- paste the Discord invite link here
}
```

Replace `"#"` with the full invite link (for example `https://discord.gg/xxxxxx`).
The header button, the contact button and the footer link all use this one value.
While it is `"#"`, the buttons show a short "coming soon" note instead of opening.

## 2. Future projects ("Next up")

At the bottom of `js/data.js` there is a list called `future`:

```js
future: [
  {
    id: "more",
    title: "More coming soon",
    desc: "New projects are on the bench. They will land here when they start.",
    status: "pending"
  },
  // add more items here, like this:
  // { id: "my-new-project", title: "My new project", desc: "One short line.", status: "pending" }
]
```

Add one object per future project. `status` can be `pending`, `ongoing`, `paused`
or `finished`. The section shows them in the same order as the list.

## 3. Projects and status

In `js/data.js`, each project has:

- `status`: `finished`, `ongoing`, `paused` or `pending`
- `desc`, `learned`, `next`: the text shown on the card and in the detail view
- `links`: `[{ labelKey: "link.open", href: "https://..." }]`
- `image`: `"art:<name>"` for the built-in drawn art, or a path / URL to a real image file

Change `status` and the card badge, the filter counts and the detail view update
by themselves. The first item in the list is shown first.

The text also exists in `js/i18n.js` (and the `js/lang/` files) under keys like
`p.billbook.desc`. If you add a completely new project, the text you type in
`js/data.js` is used for every language until you add translations.

## Themes and languages

- Themes: the five swatch buttons in the header. Saved in `localStorage` as `frz-theme`.
  Default is Night. Theme colours live in `css/tokens.css`.
- Languages: the picker in the header. English + 8 more, with Arabic right-to-left.
  Saved as `frz-lang`. Arabic, Hindi and Japanese fonts load only when picked.

## Sounds

All sounds are made in code with WebAudio: `tick`, `pop`, `whoosh`, `chime`.
Sound starts only after the first click or tap. The same sound never plays
more than two times in a row. The switch saves its choice in `localStorage`.

## Hosting

GitHub Pages, from the `main` branch, root folder. `.nojekyll` keeps the files as they are.
