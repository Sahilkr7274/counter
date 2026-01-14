## Repository overview

This is a minimal Vite + React app (template-style). Key facts:

- Entry HTML: `index.html` → module `src/main.jsx` (root `div#root`).
- Root React render: `createRoot(document.getElementById('root')).render(...)` in `src/main.jsx`.
- Main UI component: `src/App.jsx` (functional components + hooks; example uses `useState`).
- Build tool: Vite configured in `vite.config.js` with `@vitejs/plugin-react`.
- Package manager scripts: see `package.json` (dev/build/preview/lint).

## Quick commands

- Start dev server (HMR): `npm run dev` (Vite default port 5173).
- Build for production: `npm run build` (outputs `dist`).
- Preview production build: `npm run preview`.
- Lint: `npm run lint` (uses root `eslint.config.js`).

## Project-specific patterns & conventions

- ES module style: `package.json` sets `"type": "module"`. Keep imports with file extensions in source files (e.g. `./App.jsx`).
- React version 19+: uses `react-dom/client` and `createRoot`; keep top-level render in `src/main.jsx`.
- Functional components + hooks are the default style (see `src/App.jsx`).
- Static assets: `src/assets/` for images/icons; note some assets are referenced from root (e.g. `/vite.svg`). Keep pathing consistent.
- CSS: global styles in `src/index.css`, component styles in `src/App.css`.

## Architecture notes (what matters to an AI editing code)

- Single-page UI: no router, no API clients, and no Context providers currently exist even though repository name is `contextapi`. If adding a Context, create `src/contexts/` and wrap the app provider in `src/main.jsx` (wrap `<App />`).
- Data flow: currently local component state (hooks). If you introduce global state, prefer a top-level provider pattern (provider in `main.jsx`, hooks or `context` files under `src/contexts/`).
- Keep `index.html` root id `root` and `script type="module" src="/src/main.jsx"` intact — Vite relies on this pathing.

## Editing & debugging tips

- Hot reload: edit `src/App.jsx` or `src/*` and dev server applies HMR. For quick checks use `npm run dev` and open `http://localhost:5173`.
- Build verification: run `npm run build` then `npm run preview` to test production artifacts locally.
- Linting: run `npm run lint`; follow `eslint.config.js` rules if adding files or changing code style.

## Environment & integrations

- Environment variables: use Vite `.env` files at project root. Prefix runtime variables with `VITE_` to expose them to the client.
- No backend or external services are configured in the template. Introduce API clients under `src/api/` or `src/services/` and keep fetch/axios usage encapsulated there.

## Files to inspect before large changes

- `package.json` — scripts and dependency versions.
- `vite.config.js` — plugins and config that affect compilation/HMR.
- `index.html` and `src/main.jsx` — entry point and render tree.
- `eslint.config.js` — lint rules that the CI/dev workflow expects.

## Examples (copy-paste friendly)

- Top-level render (in `src/main.jsx`):

```js
import { createRoot } from 'react-dom/client'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- Common state pattern (in `src/App.jsx`):

```js
import { useState } from 'react'
function App() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(c => c + 1)}>count is {count}</button>
}
```

## Merge guidance

- If you already have a `.github/copilot-instructions.md`, preserve manual notes and any CI-specific instructions. This file is intentionally concise — add project-specific CI, testing, or deployment notes only when discoverable in the repo.

---
If any of this is incomplete or you want more detail (CI, environment, or suggested folder layout for Context/API clients), tell me which area to expand and I'll iterate.
