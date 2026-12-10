# İbrahim Öz — Engineering Portfolio

Bilingual personal portfolio featuring CafeFlow, STM32 automotive diagnostics, engineering experience, education and selected GitHub projects. Built with React, TypeScript and Vite. No backend, API keys or analytics are required.

## Development

Use Node.js 22 (22.12 or newer). The initial `npm install` generates `package-lock.json`; commit that file so CI can run `npm ci`.

```sh
npm install
npm test
npm run build
npm run preview
```

Use `npm run dev` for development.

## GitHub Pages deployment

Create a **new empty public repository** named `ibrahimoz16.github.io` (if it exists, inspect and back up its contents first). In repository Settings → Pages, set Source to **GitHub Actions**. The included workflow tests and builds the site, then deploys `dist` on pushes to `main` or a manual run. If the initial run fails because Pages was not yet enabled, enable Pages and re-run it. No secrets are required. The Vite base is `/` for a GitHub user site, not a project subpath.

```sh
git init
git branch -M main
git add .
git commit -m "Initial release: personal engineering portfolio"
git remote add origin https://github.com/ibrahimoz16/ibrahimoz16.github.io.git
git push -u origin main
```

This separate repository does not change CafeFlow or its demo repository.

## Edit content

- `src/data.ts`: translations, skills and links. Update both languages when editing text.
- `src/main.tsx`: layout and components.
- `src/style.css`: design, responsive layout and theme.
- `public/images/`: demo screenshots (synthetic data only).
- To enable CV download, place a redacted, public-safe PDF in `public/cv.pdf` and set `links.cv` to `/cv.pdf` in `src/data.ts`.
- To enable LinkedIn, set `links.linkedin` to your verified public profile URL (https://www.linkedin.com/in/...). Empty values hide these buttons.

No production system URL, credentials, private repository link or personal email are included. Language and theme preferences are stored locally when browser storage is available.

## Validation

Five Node data tests passed with Node 22. A temporary browser preview using the transpiled JSX and an available older React runtime was checked at widths 320, 390, 768 and 1440 px; language switch, theme switch and mobile navigation passed. The actual React 19/Vite build could not be executed in the preparation environment because npm registry DNS access failed. Run the commands above and check the Pages workflow before considering this release verified. Theme/language persistence across browser sessions still needs real-build testing.
