# Redesign report — simple, professional, bilingual

## What changed

The portfolio moved from a dense, animated dossier to a quieter one-page site:

- Hero reduced to name, role, one sentence and two actions.
- About reduced to two paragraphs plus one line about life outside work.
- Experience is a plain timeline; projects are three cards with custom SVG diagrams.
- Skills are four groups of chips; certifications are three featured items plus a compact list.
- Contact includes Madrid, copy-email, GitHub, LinkedIn and both CVs.
- Spanish and English are first-class, with one selector in the navbar.
- GSAP and Motion were removed. Scroll reveals now use `IntersectionObserver` and only move content.
- GitHub repository data is fetched at build time into `src/data/repos.json`; the browser never calls the API.
- The two published CVs are generated from `scripts/build_cv.py` without a phone number or personal PDF metadata.

## Bundle before / after

Measured with `npm run build` on the same machine.

| Asset | Before | After |
|---|---:|---:|
| HTML | 4.08 kB / 1.45 kB gzip | 4.49 kB / 1.47 kB gzip |
| CSS | 30.72 kB / 6.88 kB gzip | 31.44 kB / 6.94 kB gzip |
| Initial JS | 510.88 kB / 168.0 kB gzip | 244.95 kB / 74.53 kB gzip |
| GSAP chunk | 114.87 kB / 45.46 kB gzip | removed |
| Motion chunk | 98.47 kB / 32.85 kB gzip | removed |
| Geist Sans | 69.65 kB | 69.65 kB |
| Geist Mono | 71.37 kB | 71.37 kB |

The initial JS budget in `tests/bundle.spec.ts` is 90 kB gzip; the current build is 74.53 kB gzip.

## Lighthouse

Mobile run with Lighthouse 12 against a local preview of the production build:

| Category | Score |
|---|---:|
| Performance | 97 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Metrics: LCP 2.1 s, CLS 0, TBT 0 ms. Raw JSON in `docs/lighthouse/mobile.json`.

## Verification

- `npm run lint` — passes (`tsc --noEmit`).
- `npm run build` — passes: HTML 4.49 kB / 1.47 kB gzip; CSS 30.59 kB / 6.91 kB gzip; initial JS 245.06 kB / 74.59 kB gzip.
- `npm test` — **264 passed** (1.4 min) across Chromium, Firefox and WebKit.
- `npm run fetch:repos -- --check` — three repositories, real URLs.
- `tests/privacy.spec.ts` — no phone in source, public files, docs or generated PDFs; no local paths in PDFs.
- `tests/accessibility.spec.ts` — axe WCAG 2.2 A/AA, Spanish and English, 1440 and 390, mobile menu and skip link.
- `tests/metadata.spec.ts` — title, description, canonical, hreflang, Open Graph, Twitter, JSON-LD, robots and OG image.
- `tests/links.spec.ts` — internal anchors, GitHub, LinkedIn, mailto, source, CVs and public assets.
- `tests/responsive.spec.ts` — no horizontal overflow at 320, 390, 768, 1024, 1440 and 1920.

## Screenshots

- `docs/screenshots/before/` — original site at commit `bed663b`, full page at 1440/1024/768/390/320 in ES and EN.
- `docs/screenshots/after/` — current site at the same widths and languages.
- `docs/screenshots/checkpoint-2/` — hero-only checkpoint at 1440 and 390 in ES and EN.

## Privacy

The original CV PDFs contain a phone number and are ignored by git. Only the generated CVs in `public/cv/` are published. They keep the email, LinkedIn, GitHub and portfolio links and drop the phone and personal PDF metadata.

The phishing diagram uses a fictional domain, `mibanco.es`, and fictional variants. It does not reference a real brand.

## Remaining risks

- The site is a client-rendered React app; without JavaScript the page shows only the `index.html` shell. Content reveals do not hide anything, but the React tree itself still requires JavaScript.
- The navbar uses a subtle backdrop blur; if a future background change lowers contrast, switch to the solid fallback documented in `docs/DESIGN.md`.
- Build-time repository metadata can go stale if the scheduled/manual refresh does not run. The committed JSON is the fallback, so the site still builds.

## Next ideas

- Add a small architecture note to CPU8 and YouMuDow in their repositories, then reuse it here.
- Add one real screenshot per project when those repositories have stable captures.
- Add a scheduled workflow to refresh repository metadata once a week.
