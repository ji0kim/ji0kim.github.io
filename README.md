# Jiyoung Kim: portfolio

My one-page portfolio, with a small working demo of my choir app. Built with React, TypeScript and Vite.

## Run it

Install a current version of Node, then:

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Runs the unit, component and accessibility tests |
| `npm run lint` | Checks the code with oxlint |
| `npm run build` | Checks types and builds the site into `dist` |

## How it is organised

- `src/App.tsx`: the whole page
- `src/choir`: the choir app demo, including the London date rules
- `src/components`: the theme switch and the hand-drawn marks

All data in the demo is invented. No employer code, data or screenshots are used.

## Deploy

Every push to `main` runs the tests and publishes the site to GitHub Pages at https://ji0kim.github.io. The steps are in `.github/workflows/deploy.yml`.
