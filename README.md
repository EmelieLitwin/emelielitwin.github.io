# 🦄 Emelie Litwin

Portfolio site built with React, TypeScript and Vite. Live at [emelielitwin.com](https://emelielitwin.com).

## Features

- Two themes: dark sci-fi and light monochrome
- Swedish and English. Swedish browsers start in Swedish, and the choice is remembered
- Keyboard and screen reader support, and reduced motion
- Self-hosted fonts, no requests to third parties

## Get started

```bash
npm install
npm run dev      # http://localhost:1337
npm run lint
npm run build
npm run preview
```

## Structure

```
src/
├── components/
│   ├── layout/      Header, Footer
│   ├── sections/    Hero, Projects, Skills, Education, About, Contact
│   └── ui/          Toggles, scroll progress, HUD, typing animation
├── contexts/        Language provider
├── hooks/           useTranslation, useTheme
├── styles/          Design tokens and the light theme
├── translations/    All text in Swedish and English
└── utils/           Safe localStorage access
```

All text lives in `src/translations/translations.ts`. Colors, spacing and fonts are tokens in `src/styles`.

## Deploy

Pushing to `main` builds and deploys the site to GitHub Pages.
