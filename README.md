# 🦄 Emelie Litwin

Portfolio site built with React, TypeScript and Vite. Live at [emelielitwin.com](https://emelielitwin.com).

## Features

- Dark and light theme, plus a few hidden ones
- English by default, with Swedish as an option. The choice is remembered
- Works with keyboard and screen readers, in high contrast and with enlarged text
- No animations when the device asks for less motion
- Self-hosted fonts, no requests to third parties

## Get started

```bash
npm install
npm run dev      # http://localhost:1337
```

| Command           | What it does                |
| ----------------- | --------------------------- |
| `npm run lint`    | Checks the code with ESLint |
| `npm run format`  | Formats it with Prettier    |
| `npm run build`   | Checks the types and builds |
| `npm run preview` | Serves the finished build   |

## Structure

```
src/
├── assets/          Images and the resume
├── components/
│   ├── layout/      Header, Footer
│   ├── sections/    Hero, Projects, Skills, Education, About, Contact
│   └── ui/          Buttons, unicorn, scroll progress, typing animation
├── contexts/        Language provider
├── hooks/           Theme, language, motion, scrolling, ways in to the hidden themes
├── styles/          Design tokens (also the dark theme) and the light theme
├── themes/          The hidden themes, one folder each. Loaded when somebody finds them
│   ├── shared.css   Their own tokens, and what they have in common
│   └── */pictures/  Drawings that the styles use
├── translations/    All text, one file per language
└── utils/           Safe localStorage access

public/bikemap/      A separate app at emelielitwin.com/bikemap
```

- **Change a text:** `src/translations/en.ts` and `sv.ts`. The build fails if one of them misses a key.
- **Add a job:** the text in both translation files, and a line in `src/components/sections/jobs.ts`.
- **Change a color, font or size:** the tokens in `src/styles/design-tokens.css`. The light theme changes them in `light.css`.
  A hidden theme sets a few of its own at the top of its CSS file, and the rest follow from those in `src/themes/shared.css`.
- **Add a hidden theme:** a folder in `src/themes` whose `index.ts` exports a `HiddenTheme` (see `types.ts`),
  a line in `registry.ts` and `icons.ts`, and its texts under `themePicker` in both translation files. The rest follows from that.
  A theme for a holiday also gets a `holiday` in `registry.ts` (see `season.ts`), so that the random button only picks it around that day.

## Deploy

Pushing to `main` checks, builds and deploys the site to GitHub Pages.
