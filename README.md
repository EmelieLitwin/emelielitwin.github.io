# 🦄 Emelie Litwin

Portfolio site built with React, TypeScript and Vite. Live at [emelielitwin.com](https://emelielitwin.com).

## Features

- Dark and light theme, plus three hidden ones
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
│   ├── boba/        A hidden theme, loaded when somebody finds it
│   ├── layout/      Header, Footer
│   ├── sections/    Hero, Projects, Skills, Education, About, Contact
│   ├── sunset/      Another one
│   ├── valentine/   Another one, which also comes out on 14 February
│   └── ui/          Buttons, unicorn, scroll progress, typing animation
├── contexts/        Language provider
├── hooks/           Theme, language, motion, scrolling, ways in to the hidden theme
├── styles/          Design tokens and the light theme
├── translations/    All text, one file per language
└── utils/           Safe localStorage access

public/bikemap/      A separate app at emelielitwin.com/bikemap
```

- **Change a text:** `src/translations/en.ts` and `sv.ts`. The build fails if one of them misses a key.
- **Add a job:** the text in both translation files, and a line in `src/components/sections/jobs.ts`.
- **Change a color or font:** the tokens in `src/styles`.

## Deploy

Pushing to `main` checks, builds and deploys the site to GitHub Pages.
