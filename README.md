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

| Command           | What it does                                                       |
| ----------------- | ------------------------------------------------------------------ |
| `npm run lint`    | Checks the code, its accessibility and that styles use tokens      |
| `npm run format`  | Formats it with Prettier                                           |
| `npm run build`   | Checks the types and builds                                        |
| `npm test`        | Tests the finished build in a browser, see [below](#accessibility) |
| `npm run preview` | Serves the finished build                                          |

The tests need a browser the first time: `npx playwright install chromium`.

## Structure

```
src/
├── assets/          Images and the resume
├── components/
│   ├── layout/      Header, Footer
│   ├── sections/    Hero, Projects, Skills, Education, About, Contact
│   ├── pictures/    The unicorn and the icons. Screen readers skip them
│   └── ui/          Everything else: buttons, dialog, theme picker, announcements
├── contexts/        Language provider
├── hooks/           Theme, language, motion, scrolling, ways in to the hidden themes
├── styles/          Design tokens and the breakpoint
├── themes/
│   ├── dark/        Neon and rain
│   ├── light/       A black and white interface
│   └── hidden/      One folder each. Loaded when somebody finds them
├── translations/    All text, one file per language
└── utils/           Safe localStorage access

build/               Makes the styles for less motion count for the choice on the page too
tests/               WCAG, screen reader, keyboard and tokens
public/bikemap/      A separate app at emelielitwin.com/bikemap
```

- **Change a text:** `src/translations/en.ts` and `sv.ts`. The build fails if one of them misses a key.
- **Add a job:** the text in both translation files, and a line in `src/components/sections/jobs.ts`.
- **Change a color, font or size:** the tokens in `src/styles/design-tokens.css`. The dark and the
  light theme change them at the top of `dark.css` and `light.css`.
  A hidden theme sets a few of its own at the top of its CSS file, and the rest follow from those in `src/themes/hidden/shared.css`.
- **Add a hidden theme:** a folder in `src/themes/hidden` whose `index.ts` exports a `HiddenTheme` (see `types.ts`),
  a line in `registry.ts` and `icons.ts`, and its texts under `themePicker` in both translation files. The rest follows from that.
  A theme for a holiday also gets a `holiday` in `registry.ts` (see `season.ts`), so that the random button only picks it around that day.

## Design tokens

Colors, text sizes, layers and focus rings are only written out once, as tokens. The rules use them by name, and
`npm run lint` stops a rule that makes up a value of its own.

- **Base:** `src/styles/design-tokens.css` has the sizes and the values that the themes start from.
- **Theme:** `dark.css` and `light.css` give the same names other values, so a component never asks which theme is on.
- **Text sizes** are named in percent of what the visitor has chosen in the browser: `--font-size-150` is 1.5 times as big.

## Accessibility

The goal is WCAG 2.2 AA in every theme. Each push is tested in Chromium before it goes live:

| Test                    | What it makes sure of                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `wcag.spec.ts`          | No errors from axe in any theme, both languages, phone and desktop. Fits at 400 % zoom |
| `screen-reader.spec.ts` | Headings in order, pictures skipped, changes of theme and language read out            |
| `keyboard.spec.ts`      | Everything can be reached, focus can be seen, dialogs keep it and give it back         |
| `motion.spec.ts`        | The choice of less motion stops everything that moves by itself, in every theme        |
| `tokens.spec.ts`        | Every token that is used exists                                                        |

Tools find far from everything, so a new part also needs a try with a real screen reader.

**Motion:** everything that moves by itself stops when the device asks for less motion, or with the choice behind the ✨ in the
footer. Write it once, under `@media (prefers-reduced-motion: reduce)`, and `build/less-motion.ts` makes it count for both.
In code, use `useReducedMotion`.

## Deploy

Pushing to `main` checks, builds, tests and deploys the site to GitHub Pages.
