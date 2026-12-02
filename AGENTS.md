# AGENTS.md

Project: alejandro-blanco-portfolio — one-page React portfolio, no router.

## Stack

- React 19, TypeScript, Vite 6, Tailwind CSS 4 (Vite plugin).
- GSAP + ScrollTrigger for section reveals; Motion for small UI transitions.
- Phosphor Icons; Geist Sans/Mono bundled from `node_modules/geist`.
- Playwright for browser tests.

## Commands

```bash
npm run dev      # Vite on :3000
npm run build    # production build
npm run lint     # tsc --noEmit
npm test         # Playwright
```

## Architecture

- `src/App.tsx` composes Navbar, the six sections, Footer and BackToTop.
- Each section owns its content and its GSAP timeline; `hooks/useGSAP.ts` scopes
  triggers and reverts them.
- `Projects.tsx` fetches public repos from the GitHub API on first view, caches
  them in `localStorage` for an hour and falls back to an error state.
- `src/index.css` holds the token system: warm ink surfaces, bone panels, one
  amber accent, 4/12px radii and the type scale.

## Conventions

- Keep the one-page anchor navigation and `index.html` metadata intact.
- Write real, specific content; never invent experience, metrics or clients.
- Keep `.hero-line` at two elements, the `.about-reveal`/`.exp-item`/`.skill-cat`/
  `.proj-card`/`.cert-reveal` hooks and the `a[href="#projects"].rounded-pill` CTA:
  the Playwright suite depends on them.
- Reveals animate transform only (never hide content at `opacity: 0`).
- No new dependencies for effects that CSS/IntersectionObserver can do.
- Check desktop 1440 and mobile 390; respect `prefers-reduced-motion`.
