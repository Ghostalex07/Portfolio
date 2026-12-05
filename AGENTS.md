# AGENTS.md

Project: alejandro-blanco-portfolio — one-page bilingual React portfolio, no router.

## Stack

- React 19, TypeScript, Vite 6, Tailwind CSS 4 (Vite plugin).
- Phosphor Icons; Geist Sans/Mono bundled from `node_modules/geist`.
- CSS transitions + IntersectionObserver for reveals. No GSAP, no Motion.
- Playwright (Chromium, Firefox, WebKit) + `@axe-core/playwright`.

## Commands

```bash
npm run dev                  # Vite on :3000
npm run build                # production build
npm run lint                 # tsc --noEmit
npm test                     # Playwright, three browsers
npm run fetch:repos          # refresh src/data/repos.json
npm run fetch:repos -- --check
npm run build:og             # regenerate public/og.png
```

## Architecture

- `src/content/{types,es,en,index}.ts` owns all copy; components read it through
  `useLanguage()`. Never hardcode display copy in a component.
- `src/i18n/LanguageProvider.tsx` resolves `?lang=` → `localStorage` →
  `navigator.language`, and updates `<html lang>`, title, description, Open Graph
  and the CV link.
- `src/App.tsx` composes Navbar, Hero, About, Experience, Skills, Projects,
  Certifications, Contact and Footer.
- `src/components/ui/Reveal.tsx` adds `data-reveal="pending"` after mount and
  `"in"` on intersection. It only moves content; it never sets `opacity: 0`.
- `Projects.tsx` reads the committed `src/data/repos.json`. `scripts/fetch-repos.mjs`
  refreshes it at build time; the browser never calls the GitHub API.
- `scripts/build_cv.py` generates the phone-free public CVs. Raw PDFs stay ignored.
- `src/index.css` holds the tokens: ink surfaces, bone text, one amber accent,
  8px controls / 12px cards, Geist type scale.

## Conventions

- Keep the one-page anchor navigation, `index.html` metadata and GitHub Pages
  deployment working.
- Write real, specific content; never invent experience, metrics, clients or
  certifications.
- Never add a phone number to the site, the CVs, metadata or the OG image.
- The phishing diagram uses a fictional domain (`mibanco.es`), never a real brand.
- Keep `.hero-line` at two elements and keep the `.about-reveal`, `.exp-item`,
  `.skill-cat`, `.proj-card`, `.cert-reveal`, `.contact-reveal` hooks; Playwright
  uses them. The primary hero CTA is `a[href="#projects"].btn-primary`.
- Reveals animate transform only. Respect `prefers-reduced-motion`.
- The navbar is 64px at the top and 52px after scrolling; keep the blur subtle
  and fall back to a solid surface if contrast or Lighthouse drops.
- Interactive targets are at least 44px. Check 320, 390, 768, 1024, 1440 and 1920.
- No new dependency for something CSS or IntersectionObserver can do. The only
  approved test dependency is `@axe-core/playwright`.
- Run `npm run lint`, `npm run build` and `npm test` before claiming completion.
