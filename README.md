# Portfolio

One-page portfolio for Alejandro Blanco: full-stack development, QA automation and security.
Bilingual ES/EN, built with React, Vite and Tailwind CSS.

**Live site:** https://ghostalex07.github.io/Portfolio/

## Stack

| Area | Technology |
|------|------------|
| UI | React 19 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS 4 |
| Icons | Phosphor Icons |
| Typography | Geist Sans / Geist Mono, bundled locally |
| Motion | CSS transitions + IntersectionObserver |
| Tests | Playwright (Chromium, Firefox, WebKit) + axe-core |

No animation library and no runtime GitHub request: the page is fully static after the build.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Vite dev server on port 3000 |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | TypeScript type check (`tsc --noEmit`) |
| `npm test` | Playwright suite in the three browsers |
| `npm run fetch:repos` | Refresh `src/data/repos.json` from the GitHub API |
| `npm run fetch:repos -- --check` | Validate the committed repo data without network |
| `npm run build:og` | Regenerate `public/og.png` (1200×630) |

## Structure

```
src/
├── content/                 # ES/EN copy, typed and separated from UI
├── i18n/                    # LanguageProvider + useLanguage
├── hooks/                   # useReveal, useScrolled
├── components/
│   ├── ui/                  # Button, Reveal, SectionLabel
│   ├── Navbar.tsx           # Compact nav, language switch, mobile focus trap
│   ├── Hero.tsx             # Name, role, intro, two CTAs
│   ├── About.tsx            # Two paragraphs + outside-work line
│   ├── Experience.tsx       # Timeline
│   ├── Skills.tsx           # Four chip groups
│   ├── Projects.tsx         # Three selected projects
│   ├── ProjectDiagram.tsx   # Inline SVG diagrams
│   ├── Certifications.tsx   # Three featured + compact list
│   ├── Contact.tsx          # Email copy, links, CV download
│   └── Footer.tsx
├── lib/repos.ts             # Typed repo data + fallback
└── data/repos.json          # Generated at build time, committed
```

## Build-time data

`scripts/fetch-repos.mjs` requests the three public repositories from
`api.github.com` and writes only `html_url`, `language`, `stargazers_count` and
`pushed_at` to `src/data/repos.json`. If the request fails, the script keeps the
committed JSON and exits successfully, so a build never depends on GitHub being
available.

The deploy workflow runs `npm run fetch:repos` before `npm run build` and passes
`GITHUB_TOKEN`. The browser never calls the GitHub API.

## CVs

`scripts/build_cv.py` regenerates the two public PDFs in `public/cv/`:

- `alejandro-blanco-cv-es.pdf`
- `alejandro-blanco-cv-en.pdf`

They contain email, LinkedIn, GitHub and the portfolio URL, but no phone number.
The original PDFs are ignored by git. Regenerating requires Python and
`reportlab`: `python3 scripts/build_cv.py`.

## Tests

`npm test` builds/serves `dist/` through `tests/support/serve.mjs` and runs the
suite against the production build. It covers content, i18n, keyboard access,
mobile menu, reduced motion, metadata, links, privacy, bundle budgets and axe
checks. The only external data source is the committed repo JSON.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`: tests first, then repo
refresh, build and deploy of `dist/` to `gh-pages`. The site is served from
GitHub Pages with `base: './'`.

Design notes live in [`docs/DESIGN.md`](docs/DESIGN.md); the redesign report is
[`docs/redesign-report.md`](docs/redesign-report.md).
