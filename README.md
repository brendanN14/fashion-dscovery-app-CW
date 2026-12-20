# Fashion Discovery & Personal Styling

University of Westminster: Adv Client-Side Dev

This project explores the connection between fashion,
music and culture. The first milestone includes a static introduction and
the development and testing setup. Discovery, styling and saved outfits are planned.

## Run locally

Tested with Node.js 24.15.0 and npm 11.12.1. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The path `/fashion-dscovery-app-CW/`
matches the GitHub repository spelling so assets can load under GitHub Pages.

## Checks

- `npm test` runs Vitest once. React Testing Library checks that the main
  landmark contains the expected page heading in jsdom. The test environment
  is configured in `vite.config.ts` and `src/tests/setup.ts`.
- `npm run build` checks TypeScript before producing the site in `dist/`.
- `npm run preview` serves the production build locally after building.

