# Rediseño simple, profesional y bilingüe — Plan de implementación

> **Para agentes:** usar `subagent-driven-development` (recomendado) o `executing-plans` para implementar este plan tarea a tarea. Cada tarea termina en un commit Convencional y en verificaciones ejecutadas, no supuestas.

**Goal:** sustituir el portfolio actual por una one-page minimalista, bilingüe ES/EN y verificable, sin perder contenido real ni metadatos.

**Architecture:** React 19 + TypeScript + Vite 6 + Tailwind 4. El contenido vive en `src/content/` separado de la presentación, con un `LanguageProvider` que actualiza `lang`, título, metadatos y URL. Los repos se resuelven en build time y se importan como JSON. Las animaciones pasan a CSS + IntersectionObserver; GSAP y Motion se eliminan. Los CV se regeneran sin teléfono y se publican como PDFs estáticos.

**Tech Stack:** React 19, TypeScript estricto, Vite 6, Tailwind 4, Phosphor Icons, Playwright, axe-core, Lighthouse, ReportLab (solo script local de CV).

**Spec:** brief del usuario del 2026-12-02 (aprobado en la conversación), `REDESIGN_PROMPT.md` y este documento.

**Estado:** plan pendiente de aprobación. No se ha modificado código de la web todavía.

---

## 1. Dirección visual y diseño sección por sección

### Paleta

Se mantiene la paleta aprobada; solo se ordena y se reduce:

| Token | Valor | Uso |
|---|---|---|
| `surface` | `#0b0b0c` | fondo principal |
| `surface-raised` | `#111110` | tarjetas, navbar, superficies |
| `surface-border` | `#26251f` | bordes de 1px |
| `text-primary` | `#f2eee6` | títulos y texto principal |
| `text-secondary` | `#b3ada2` | párrafos |
| `text-muted` | `#a29c91` | fechas, notas, metadatos |
| `accent` | `#e8a33d` | único acento: CTA, foco, enlaces activos, detalle |
| `accent-ink` | `#1a1206` | texto sobre ámbar |
| `bone` | `#ece6da` | texto claro / superficie de diagramas |
| `ink` | `#161513` | texto sobre bone |

Contraste objetivo: texto principal ≥ 12:1; secundario ≥ 6:1; ámbar sobre tinta ≥ 7:1; texto de botón sobre ámbar ≥ 7:1. Si el blur del navbar baja el contraste, se cambia a fondo sólido `#0b0b0c` sin discusión.

### Tipografía

- **Geist Sans** para todo: títulos, cuerpo, botones, navegación.
- **Geist Mono** solo para fechas, años, nombres de archivo y pequeños metadatos. Tamaño mínimo 12px, sin mayúsculas forzadas ni tracking enorme.
- Escala:
  - Hero: `clamp(3.25rem, 9vw, 7.5rem)`, line-height `0.92`, tracking `-0.045em`.
  - H2: `clamp(2rem, 4vw, 3.25rem)`, line-height `1.05`.
  - H3: `1.25rem–1.5rem`, line-height `1.2`.
  - Cuerpo: `1rem–1.125rem`, line-height `1.65`, máximo `65ch`.
  - Metadatos: `0.8125rem` (13px), line-height `1.4`.
- Sin `text-[10px] uppercase tracking-[0.2em]`. Las etiquetas de sección son texto normal en mono 13px, color muted.

### Espacio y composición

- Ancho máximo: `1120px`; contenido de lectura `680px`; hero `960px`.
- Padding vertical de sección: `clamp(72px, 10vw, 136px)`.
- Escala de espacio: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Radios: `8px` para botones/controles, `12px` para tarjetas, `9999px` solo para chips. Nada de `rounded-2xl` mezclados.
- Bordes: siempre `1px solid var(--color-surface-border)`. Sin sombras pesadas; como máximo una sombra difusa < 0.05 para hover de tarjeta.
- Alineaciones: una sola columna editorial; las secciones usan una rejilla de 12 columnas solo cuando aporta (About y Experience). Nada de bento decorativo.

### Navbar

- Altura 64px en top, 52px compactada tras 8px de scroll.
- Logo textual `Alejandro Blanco` a la izquierda; enlaces `Inicio`, `Sobre mí`, `Experiencia`, `Proyectos`, `Skills`, `Contacto`; selector `ES / EN` a la derecha.
- Sin numeración, sin iconos sociales en la barra (van al contacto/footer).
- Al hacer scroll: fondo `surface/95`, `backdrop-filter: blur(6px)`, borde inferior. Si axe o Lighthouse detectan problema de contraste/rendimiento, se usa `surface` sólido.
- Móvil: botón de menú de 44×44, panel a pantalla completa, focus trap, `Escape` cierra, `aria-expanded` y `aria-controls`.
- `aria-current="page"` en el enlace de la sección visible.

### Hero

```
┌──────────────────────────────────────────────────────────────┐
│ Alejandro Blanco                         Inicio · Sobre mí … │
│                                                              │
│  Alejandro Blanco                                            │
│                                                              │
│  Full-stack developer · QA automation & security             │
│                                                              │
│  Desarrollo software full-stack y automatizo los tests que   │
│  lo mantienen estable. Ahora en DIGITAL55.                   │
│                                                              │
│  [ Ver proyectos ]   [ Descargar CV ]                        │
└──────────────────────────────────────────────────────────────┘
```

- `min-height: 78svh`, mucho aire; fondo con grid de 64px y ruido SVG al 2.5%, ambos con `pointer-events: none`.
- Nombre en una sola línea en desktop (`Alejandro Blanco`); dos `<span className="hero-line">` inline como hook de tests, que pueden envolver de forma natural en móvil.
- La línea de rol lleva el ámbar como único acento tipográfico.
- Dos botones: primario ámbar `Ver proyectos` (ancla `#projects`) y secundario outline `Descargar CV` (PDF del idioma activo). Ambos 44px de alto, radio 8px.
- Nada de panel de estado, terminal, telemetría, iconos sociales ni disponibilidad.

### Sobre mí

```
Sobre mí
Dos párrafos cortos, 55–65ch, texto secundario.
...
────────────────────────────────────────────
Fuera del trabajo: Linux, un homelab con Immich, música y gym.
```

- Dos párrafos humanos: quién soy, dónde trabajo/estudio, Erasmus, full-stack + QA + seguridad.
- Una línea separada por borde superior con lo de fuera del trabajo.
- Sin “principles”, sin tarjetas, sin iconos decorativos.
- La educación se menciona dentro del texto (UNIE + Erasmus AGH), no como bloque aparte.

### Experiencia

```
Experiencia
Jul 2026 — Presente   Software Developer
                      DIGITAL55 · Madrid
                      · ...
                      · ...

Jun 2025 — Sep 2025   IT Instructor
                      Freelance · Madrid
                      · ...

Ene 2024 — Mar 2025   IT Specialist
                      RTTC · Tres Cantos
                      · ...
```

- Timeline de una sola línea vertical de 1px; fechas en Geist Mono 13px a la izquierda.
- Puesto en Geist Sans 18–20px; empresa y ubicación en texto secundario.
- 2–3 bullets concretos por rol, sin métricas inventadas.
- Punto ámbar solo en el rol actual.
- Hook `.exp-item` conservado para los tests.

### Proyectos

```
Proyectos
Tres tarjetas. Cada una:
┌─────────────────────────────┐
│ [ diagrama / captura ]      │
│ cpu8                        │
│ Descripción de dos líneas.  │
│ Verilog · FPGA · Arquitectura│
│ Ver repositorio →           │
└─────────────────────────────┘
```

- Grid de 3 columnas ≥ 1024px; 1 columna por debajo. Sin carrusel.
- Tarjeta `surface-raised`, borde 1px, radio 12px, padding 20px; imagen/diagrama en una superficie `#141412` con borde y radio 8px.
- Hover: borde ámbar, `translateY(-2px)`, diagrama `scale(1.02)`, flecha `translateX(2px)`; 180ms. Nada de sombras grandes.
- Cada tarjeta: diagrama propio, nombre, descripción de 2 líneas, 3 tags de stack y enlace `Ver repositorio`.
- Proyectos: `cpu8`, `phishing-domain-detection`, `YouMuDow`.
- Diagramas SVG propios, sin capturas falsas:
  - **cpu8:** bloques `PC → IR → ALU → RAM` con bus y una instrucción de ejemplo.
  - **phishing:** dominio base `mibanco.es` y variantes ficticias; cada sospecha con su puntuación. Nunca marcas reales.
  - **YouMuDow:** ventana mínima tipo app con cola de descargas, metadatos y botón CLI.
- Los diagramas son decorativos (`aria-hidden="true"`); la descripción de la tarjeta cuenta lo importante.
- Datos de repos (URL, lenguaje, estrellas, último push) desde `src/data/repos.json`, generado en build time. Sin `fetch` en el navegador, sin skeleton, sin caché localStorage.

### Skills

Cuatro grupos, chips sencillos, sin barras ni porcentajes:

1. **Lenguajes & desktop:** Python, Java, TypeScript, C, Bash, Tkinter / CustomTkinter.
2. **Web & backend:** Angular, React, HTML/CSS, Tailwind, MySQL, PostgreSQL.
3. **QA & automatización:** Playwright, Selenium, Gherkin, API testing, pytest, Xray, Jira.
4. **Cloud, sistemas & seguridad:** Azure, AWS, Docker, CI/CD, GitHub Actions, Linux, Maven, Git, detección de phishing.

- `Tkinter / CustomTkinter` vive en el grupo 1, no en Web.
- `Networking` no aparece en el portfolio.
- Chips: 14px, padding 6px 12px, borde 1px, radio 999px, hover borde ámbar. Sin iconos.
- Hook `.skill-cat` conservado.

### Certificaciones

- 3 destacadas en una fila (Cisco Junior Cybersecurity Analyst, AZ-500, AWS Academy Cloud Architecting), con emisor y año.
- Resto en lista compacta de dos columnas: SC-900, MS-900, Anthropic (Claude Code / API / MCP / Agent Skills), Experis Azure Security Administrator, International Hackathon, EF SET B2.
- Sin carrusel, sin logos, sin insignias grandes.
- Hook `.cert-reveal` conservado.

### Contacto y footer

```
¿Hablamos?
[ alejandro.b.j.007@gmail.com  Copiar ]
GitHub · LinkedIn · CV ES · CV EN

© 2026 Alejandro Blanco
```

- Un solo bloque de contacto, sin formulario.
- Botón de copiar con `aria-live="polite"`: “Copiado” durante 2s.
- Email, GitHub, LinkedIn y CVs ES/EN; `Madrid` como única línea de ubicación.
- Footer mínimo: copyright, “Código fuente” (repo público de GitHub), “Volver arriba” y nota de que el CV está disponible en ambos idiomas.
- Se elimina el botón flotante `BackToTop`; el enlace del footer cumple esa función.

### Movimiento y detalles

Tres detalles, no todos: **grid/noise sutil en el hero**, **hover elegante en tarjetas** y **navbar que se compacta**. El cambio de idioma es instantáneo, sin fade de página.

- `Reveal` con IntersectionObserver: `translateY(12px) → 0`, 300ms, solo transform. La opacidad siempre es 1; sin JS el contenido ya es visible.
- `prefers-reduced-motion: reduce`: sin transform, sin transición, sin scroll suave.
- Navbar: altura y fondo transicionan 180ms.
- Nada de parallax, partículas, scroll-jacking ni animaciones ligadas al scroll más allá del reveal.

### Bilingüe

- Selector `ES / EN` en navbar, persistido en `localStorage` y reflejado en `?lang=es|en`.
- `document.documentElement.lang`, `document.title`, `meta[name=description]`, `og:locale`, `og:locale:alternate`, `link[hreflang]` y el PDF de CV cambian con el idioma.
- Contenido completo en `src/content/es.ts` y `src/content/en.ts`; mismo shape y mismas claves.
- Sin texto hardcodeado en componentes.
- Idioma inicial: `?lang` → `localStorage` → `navigator.language` (es → ES, resto → EN).

---

## 2. Restricciones globales

- No inventar experiencia, métricas, clientes ni certificaciones. Fuente: CVs reales y LinkedIn.
- **Nunca** incluir el número móvil del CV en HTML, JS, PDFs publicados, metadatos, OG image, docs ni tests. Los PDFs originales se quedan fuera de git. Los tests detectan el patrón de móvil español, no un número literal.
- El diagrama de phishing usa solo dominios ficticios (`mibanco.es` y variantes). Nada de PayPal, Google, Microsoft, Amazon, bancos reales, etc.
- No añadir dependencias de runtime. Solo `@axe-core/playwright` como devDependency para accesibilidad.
- TypeScript estricto; prohibido `any` nuevo. Contenido separado de presentación.
- Reveals solo con `transform`; nunca `opacity: 0` como estado inicial.
- Responsive 320–1920; WCAG 2.2 AA; foco visible; targets ≥ 44×44; teclado completo.
- Mantener `robots noai, noimageai`, comentarios anti-AI, JSON-LD, OG/Twitter, `public/robots.txt`, `public/ai.txt`, `public/humans.txt`, `public/sitemap.xml`, `public/.well-known/security.txt`.
- Mantener `base: './'` para GitHub Pages y el deploy a `gh-pages`.
- Un commit Convencional por tarea. No tocar `main`. No push sin pedirlo.
- Todos los tests fijan el idioma con `openApp(page, { lang: "es" })` (o `"en"` en los de i18n) para no depender del locale del sistema.

---

## 3. Baseline medido (antes)

Build actual en `redesign` (idéntico a `main` en `bed663b`):

| Asset | Raw | Gzip |
|---|---:|---:|
| `index.html` | 4.08 kB | 1.45 kB |
| CSS | 30.72 kB | 6.88 kB |
| `motion` JS | 98.47 kB | 32.85 kB |
| `gsap` JS | 114.87 kB | 45.46 kB |
| `index` JS | 297.54 kB | 89.68 kB |
| **JS total** | **510.88 kB** | **168.0 kB** |

Objetivo después: sin `motion` ni `gsap`; **JS inicial < 90 kB gzip**; CSS < 12 kB gzip. Se medirá con el build real y se documentará en `docs/redesign-report.md` con el antes y el después. Si el resultado queda por encima, se reporta el número real y el desglose, sin redondear a la baja.

---

## 4. Review Focus

Cinco clases de fallo que la spec implica y que deben quedar pinneadas con tests:

1. **Privacidad:** el teléfono no aparece en HTML, JS, PDFs publicados, metadatos ni OG image; los PDFs originales no están trackeados.
2. **Marcas reales:** el diagrama de phishing no menciona ninguna marca real y usa `mibanco.es`.
3. **Datos de repos:** no hay peticiones a `api.github.com` en runtime; el JSON de build time existe, tiene las 3 URLs correctas y hay fallback si falta una entrada.
4. **Idioma:** ES/EN cambian copy, `lang`, título, metadatos, URL y CV; el contenido tiene las mismas claves en ambos idiomas; el toggle persiste.
5. **Accesibilidad y robustez:** sin JS el contenido se ve; reduced-motion elimina transformaciones; foco/teclado/tap targets; contraste AA también con el navbar compactado.

Cada una tiene test en la tarea que posee el código (ver matriz final).

---

## 5. Mapa de archivos

```
src/
  content/
    types.ts                 # tipos compartidos
    es.ts                    # copy ES
    en.ts                    # copy EN
    index.ts                 # content + languages
  i18n/
    LanguageProvider.tsx     # estado, localStorage, URL, metadata
    useLanguage.ts           # hook tipado
  data/
    repos.json               # datos de repos generados en build time
  lib/
    repos.ts                 # tipos, fallback y resolveRepo()
  hooks/
    useReveal.ts             # IntersectionObserver
    useScrolled.ts           # navbar compacta
  components/
    ui/Reveal.tsx
    ui/SectionLabel.tsx
    ui/Button.tsx
    Navbar.tsx
    Hero.tsx
    About.tsx
    Experience.tsx
    Projects.tsx
    ProjectDiagram.tsx
    Skills.tsx
    Certifications.tsx
    Contact.tsx
    Footer.tsx
    ErrorBoundary.tsx
  App.tsx
  main.tsx
  index.css
scripts/
  fetch-repos.mjs            # build time; no runtime fetch
  build_cv.py                # ReportLab; sin teléfono
  capture.mjs                # capturas before/after
public/
  cv/alejandro-blanco-cv-es.pdf
  cv/alejandro-blanco-cv-en.pdf
  og.png
tests/
  support/harness.ts         # openApp + language + network guard
  support/reveal.ts          # mide transform, no opacity
  content.spec.ts
  i18n.spec.ts
  hero.spec.ts
  sections.spec.ts
  repos-data.spec.ts
  projects.spec.ts
  skills.spec.ts
  certifications.spec.ts
  contact.spec.ts
  cv.spec.ts
  privacy.spec.ts
  bundle.spec.ts
  accessibility.spec.ts
  metadata.spec.ts
  links.spec.ts
  responsive.spec.ts
  animations.spec.ts         # actualizado
  design-tokens.spec.ts      # actualizado
  mobile-menu.spec.ts        # actualizado
  reduced-motion.spec.ts     # actualizado
  console.spec.ts            # se mantiene
docs/
  redesign-plan.md
  DESIGN.md
  redesign-report.md
  lighthouse/mobile.json
  screenshots/before/
  screenshots/after/
```

Se eliminan: `src/hooks/useGSAP.ts`, `src/components/BackToTop.tsx`, `tests/github-api.spec.ts`, `tests/support/repos.ts`, y el mock de GitHub de `tests/support/harness.ts`.

---

## 6. Interfaces

### Contenido

```ts
// src/content/types.ts
export type Language = "es" | "en";
export type ProjectId = "cpu8" | "phishing-domain-detection" | "YouMuDow";
export type DiagramKind = "cpu8" | "phishing" | "youmudow";

export interface NavItem { href: string; label: string; }
export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  bullets: string[];
}
export interface SkillGroup { id: string; title: string; items: string[]; }
export interface Certification { name: string; issuer: string; year: string; featured?: boolean; }
export interface ProjectCopy { id: ProjectId; title: string; description: string; tags: string[]; diagram: DiagramKind; }
export interface Content {
  meta: { title: string; description: string; ogLocale: string; };
  nav: NavItem[];
  hero: { firstName: string; lastName: string; role: string; intro: string; primaryCta: string; secondaryCta: string; };
  about: { label: string; paragraphs: [string, string]; outside: string; };
  experience: { label: string; items: ExperienceItem[]; };
  skills: { label: string; groups: SkillGroup[]; };
  projects: { label: string; items: ProjectCopy[]; repoLabel: string; };
  certifications: { label: string; featured: Certification[]; rest: Certification[]; };
  contact: { label: string; heading: string; location: string; email: string; copy: string; copied: string; github: string; linkedin: string; cvEs: string; cvEn: string; };
  footer: { copyright: string; sourceLabel: string; sourceUrl: string; backToTop: string; cvNote: string; };
}
```

`src/content/index.ts` exporta `content: Record<Language, Content>` y `languages = ["es", "en"] as const`. Los dos objetos tienen exactamente las mismas claves y la misma longitud de arrays.

### Idioma

```ts
// src/i18n/useLanguage.ts
export function useLanguage(): {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Content;
};
```

`LanguageProvider`:
- inicializa con `?lang` válido, luego `localStorage.getItem("lang")`, luego `navigator.language`.
- en `setLang`: actualiza estado, `localStorage`, `history.replaceState` con `?lang=`, `document.documentElement.lang`, `document.title` y `meta[name=description]`.
- expone `t` memoizado.
- el selector tiene `aria-label="Cambiar idioma"` y botones `ES`/`EN` con `aria-pressed`.

### Repos build time

```ts
// src/lib/repos.ts
export interface RepoData {
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
}
export type RepoMap = Partial<Record<ProjectId, RepoData>>;
export const REPO_FALLBACK: Record<ProjectId, RepoData>;
export function resolveRepo(source: RepoMap | undefined, id: ProjectId): RepoData;
```

`src/data/repos.json`:

```json
{
  "generatedAt": "2026-12-02T00:00:00.000Z",
  "repos": {
    "cpu8": { "html_url": "https://github.com/Ghostalex07/cpu8", "language": "Verilog", "stargazers_count": 0, "pushed_at": "2026-11-01T00:00:00Z" },
    "phishing-domain-detection": { "html_url": "https://github.com/Ghostalex07/phishing-domain-detection", "language": "Python", "stargazers_count": 0, "pushed_at": "2026-11-01T00:00:00Z" },
    "YouMuDow": { "html_url": "https://github.com/Ghostalex07/YouMuDow", "language": "Python", "stargazers_count": 0, "pushed_at": "2026-11-01T00:00:00Z" }
  }
}
```

Los valores iniciales se sustituyen ejecutando `npm run fetch:repos` con red. El script nunca escribe si falla una petición; conserva el JSON anterior y sale con 0.

### CV

```text
public/cv/alejandro-blanco-cv-es.pdf
public/cv/alejandro-blanco-cv-en.pdf
```

- Generados por `python3 scripts/build_cv.py`.
- Sin teléfono, sin `Author`, `Creator: Portfolio CV builder`, sin rutas locales.
- Enlaces clickables a email, LinkedIn, GitHub y portfolio.
- El contenido es fiel al CV actual salvo la línea de teléfono y los metadatos. El portfolio omite `Networking`; el CV conserva su contenido técnico original.

---

## 7. Tareas

### Task 0: commit del plan (solo tras aprobación)

**Files:** `docs/redesign-plan.md`

- [x] Aprobado por el usuario el 2026-12-02, con hero A, certificaciones Cisco/AZ-500/AWS, Madrid en contacto, enlace “Código fuente” y objetivo <90 kB gzip.
- [ ] Revisar que el plan refleja el OK del usuario.
- [ ] `git add docs/redesign-plan.md`
- [ ] `git commit -m "docs: add simple bilingual redesign plan"`

---

### Task 1: modelo de contenido bilingüe + privacidad básica

**Files:**
- Create: `src/content/types.ts`, `src/content/es.ts`, `src/content/en.ts`, `src/content/index.ts`
- Create: `tests/content.spec.ts`
- Modify: `.gitignore`
- Test: `tests/content.spec.ts`

**Interfaces:**
- Produce: `Content`, `Language`, `ProjectId`, `content`, `languages`.

- [ ] **Step 1: escribir el test que falla**

`tests/content.spec.ts`:
- importa `content` y `languages` desde `../src/content`.
- `expect(Object.keys(content.es).sort()).toEqual(Object.keys(content.en).sort())`.
- recorre arrays (`nav`, `experience.items`, `skills.groups`, `projects.items`, `certifications.featured`, `certifications.rest`) y compara longitudes.
- `const PHONE_RE = /(?:\+34[\s.-]?)?(?:6|7)\d{2}[\s.-]?\d{3}[\s.-]?\d{3}/;`
- `expect(JSON.stringify(content)).not.toMatch(PHONE_RE)`; `expect(JSON.stringify(content)).not.toMatch(/tel:/i)`.
- `expect(JSON.stringify(content.es.skills)).toContain("Tkinter / CustomTkinter")`.
- `expect(JSON.stringify(content.es.skills)).not.toMatch(/Networking/i)`.
- `expect(content.es.projects.items.map(p => p.id)).toEqual(["cpu8","phishing-domain-detection","YouMuDow"])`.
- `expect(content.es.contact.cvEs).toMatch(/-es\.pdf$/)`; `cvEn` termina en `-en.pdf`.

- [ ] **Step 2: ejecutar y verlo fallar**

Run: `npx playwright test tests/content.spec.ts --project=chromium --reporter=line`
Expected: FAIL porque `src/content` no existe.

- [ ] **Step 3: crear tipos y copy**

- `types.ts` exactamente como en Interfaces.
- `es.ts` y `en.ts` con copy real:
  - ES hero intro: `Desarrollo software full-stack y automatizo los tests que lo mantienen estable. Ahora en DIGITAL55.`
  - EN hero intro: `I build full-stack software and automate the tests that keep it stable. Currently at DIGITAL55.`
  - ES About párrafo 1: `Soy Alejandro, desarrollador de software en DIGITAL55 y estudiante de último año de Ingeniería Informática en UNIE. Hice un Erasmus en la AGH de Cracovia, donde trabajé con gente de distintos países y formas de construir.`
  - ES About párrafo 2: `Me muevo entre el desarrollo full-stack y el QA: Python, Java, Angular, Playwright y Selenium. Me interesa la parte que casi nadie ve: que una funcionalidad sea comprensible, esté probada y no se rompa al siguiente cambio. También me interesa la seguridad, sobre todo la detección de phishing.`
  - EN equivalente, mismo contenido, frases cortas.
  - Outside ES: `Fuera del trabajo: Linux, un homelab con Immich, música y gym.`
  - Outside EN: `Outside work: Linux, a homelab running Immich, music, and the gym.`
  - Experience: los 3 roles reales del CV con 2–3 bullets cada uno; fechas en texto (`Jul 2026`, `Presente`, etc.).
  - Skills: los 4 grupos del diseño, con `Tkinter / CustomTkinter` en el grupo 1 y sin `Networking`.
  - Projects: descripciones de 2 líneas; phishing usa `mibanco.es` solo en el diagrama, no en el copy.
  - Certifications: 3 featured + 6 rest.
  - Contact: email `Alejandro.bj007@gmail.com`; GitHub `https://github.com/Ghostalex07`; LinkedIn `https://www.linkedin.com/in/alejandroblancojimenez/`; CVs `./cv/alejandro-blanco-cv-es.pdf` y `./cv/alejandro-blanco-cv-en.pdf`.
- `index.ts` compone `content`.

- [ ] **Step 4: ignorar los PDFs originales**

Añadir a `.gitignore`:

```gitignore
/CV_Alejandro_Blanco_Jimenez.pdf
/CV_Alejandro_Blanco_Jimenez_EN.pdf
```

- [ ] **Step 5: ejecutar el test y verlo pasar**

Run: `npx playwright test tests/content.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 6: commit**

```bash
git add src/content tests/content.spec.ts .gitignore
git commit -m "feat: add bilingual content model"
```

---

### Task 2: shell, tokens, navbar, hero e i18n

**Files:**
- Create: `src/i18n/LanguageProvider.tsx`, `src/i18n/useLanguage.ts`
- Create: `src/hooks/useReveal.ts`, `src/hooks/useScrolled.ts`
- Create: `src/components/ui/Reveal.tsx`, `src/components/ui/SectionLabel.tsx`, `src/components/ui/Button.tsx`
- Modify: `src/main.tsx`, `src/App.tsx`, `src/index.css`
- Rewrite: `src/components/Navbar.tsx`, `src/components/Hero.tsx`
- Create: `scripts/capture.mjs`
- Modify: `tests/animations.spec.ts`, `tests/design-tokens.spec.ts`, `tests/mobile-menu.spec.ts`
- Create: `tests/i18n.spec.ts`, `tests/hero.spec.ts`
- Test: `tests/i18n.spec.ts`, `tests/hero.spec.ts`, `tests/mobile-menu.spec.ts`, `tests/design-tokens.spec.ts`

**Interfaces:**
- Consume: `content`, `useLanguage`.
- Produce: `LanguageProvider`, `useLanguage`, `Reveal`, `SectionLabel`, `Button`.

- [ ] **Step 1: capturar el “antes”**

Crear `scripts/capture.mjs` que:
- sirve `dist/` con un `http` server mínimo de Node en un puerto efímero (sin dependencias); `BASE_URL` opcional lo sobrescribe.
- lanza Chromium con `prefers-reduced-motion: reduce`.
- captura full-page a 1440×900, 1024×768, 768×1024, 390×844, 320×720.
- recibe `before` o `after` como argumento y guarda en `docs/screenshots/<arg>/<width>.png`.
- captura ES y EN (`?lang=es|en`) y espera 400 ms.

Run:
```bash
npm run build
node scripts/capture.mjs before
```
Expected: 5 PNGs del diseño actual en `docs/screenshots/before/`.

- [ ] **Step 2: escribir los tests que fallan**

`tests/hero.spec.ts`:
- `openApp(page, { lang: "es" })`.
- `expect(page.locator(".hero-line")).toHaveCount(2)`.
- H1 contiene `Alejandro` y `Blanco`.
- hay un `p` con `Full-stack developer · QA automation & security` y un `.hero-intro` con el copy exacto aprobado.
- en 1440 el H1 ocupa una sola línea visual; en 390 puede envolver.
- exactamente 2 CTAs en el hero: `a[href="#projects"]` y `a[download]`; la descarga ES termina en `-es.pdf`.
- no existe texto `Software Developer at DIGITAL55`, `Available` ni `telemetry`.
- `header[data-nav]` mide 64px al top; tras `scrollTo(0, 500)` mide 52px y su fondo deja de ser transparente (`backdrop-filter` con blur o fondo sólido).

`tests/i18n.spec.ts`:
- `openApp(page, { lang: "es" })`; H1 y rol visibles; `html[lang="es"]`.
- click en `button[data-lang="en"]`; espera `html[lang="en"]`; el intro cambia a inglés; `localStorage.lang === "en"`; `location.search` contiene `lang=en`; el CV cambia a `-en.pdf`.
- reload; sigue en EN.
- click en `ES`; vuelve a ES y persiste.
- `document.title` y `meta[name="description"]` cambian.

`tests/mobile-menu.spec.ts`:
- viewport 390; botón `button[aria-controls]` visible; abre panel; primer enlace recibe foco; Tab no sale del panel; Escape cierra y devuelve foco al botón; links miden ≥44px.
- viewport 1440: botón móvil oculto; enlaces visibles.

`tests/design-tokens.spec.ts`:
- `--color-accent` es `#e8a33d`.
- `.btn-primary` tiene radio 8px, alto ≥44px; `.proj-card` 12px (aún el antiguo). El radio de `.chip` se comprueba en Task 5, cuando exista.
- foco visible en `a[href="#projects"]` con outline ámbar.
- no hay `rounded-2xl` en elementos visibles.
- token `--color-text-muted` opaco y AA sobre `--color-surface-raised`.

`tests/animations.spec.ts`:
- hero-line ×2 y transform resuelto (`matrix` con `ty = 0` o `none`) tras 500ms.
- `#about` reveal: opacity 1 y transform resuelto tras scroll.

- [ ] **Step 3: ejecutar y verlos fallar**

Run: `npx playwright test tests/hero.spec.ts tests/i18n.spec.ts tests/mobile-menu.spec.ts tests/design-tokens.spec.ts --project=chromium --reporter=line`
Expected: FAIL por estructura/idioma nuevos.

- [ ] **Step 4: implementar tokens y shell**

`src/index.css`:
- `@theme` con la paleta de la sección 1; mantener aliases que aún usan los componentes viejos (`bone`, `ink`, `accent-soft`, `accent-muted`, `surface-2`, `shadow-lift`, `shadow-float`) hasta Task 7.
- `body`: `background: var(--color-surface)`, `color: var(--color-text-primary)`, `font-family` Geist Sans.
- `.container-page`: `width: 100%; max-width: 1120px; margin-inline: auto; padding-inline: clamp(20px, 5vw, 32px);`
- `.section`: `padding-block: clamp(72px, 10vw, 136px);`
- `.section-label`: mono 13px, color muted, sin uppercase/tracking.
- `.btn-primary`, `.btn-secondary`, `.btn-ghost`: 44px, radio 8px, transición 180ms; foco visible 2px ámbar.
- `.chip`: 14px, borde, radio 999px, padding 6px 12px.
- `.reveal`: `transform: translateY(12px)` solo cuando `data-reveal="pending"`; `data-reveal="in"` → `translateY(0)`; `transition: transform 300ms var(--ease-out-expo)`. Nunca `opacity: 0`.
- `@media (prefers-reduced-motion: reduce)`: `scroll-behavior: auto`; `.reveal { transform: none !important; transition: none !important; }`.
- `.hero-grid`: grid 64px con `linear-gradient` de líneas al 4% + SVG noise data URI al 2.5%; `mask-image: radial-gradient(...)`.

`src/i18n/LanguageProvider.tsx` + `useLanguage.ts`:
- implementar exactamente la interfaz de la sección 6.
- En `main.tsx`, envolver `<App />` con `<LanguageProvider>`. `App.tsx` no necesita `useLanguage`; cada sección consume el hook y el cambio de idioma es instantáneo.

`src/components/ui/Reveal.tsx`:
- client component con `useRef`, `useEffect`, `IntersectionObserver` (`rootMargin: "0px 0px -10% 0px"`, `threshold: 0.1`).
- renderiza un `div` con `data-reveal="pending"` solo tras montar; al intersectar, `data-reveal="in"` y `unobserve`.
- `prefers-reduced-motion` → no observer, no pending.
- acepta `as?: "div" | "section" | "li"` y `className`.

`src/hooks/useScrolled.ts`: `useState(false)` + `useEffect` con `window.addEventListener("scroll", ..., { passive: true })`, threshold 8; cleanup.

`src/components/ui/Button.tsx`: variantes `primary`/`secondary`/`ghost`; renderiza `<a>` si `href`, `<button>` si no; `className` con `.btn-*`.

`src/components/ui/SectionLabel.tsx`: `<p className="section-label">{children}</p>`.

`Navbar.tsx`:
- `<header data-nav>` fixed top; `useScrolled`; altura 64/52; `bg-surface/95` + `backdrop-blur-[6px]` + borde al scrolled; en top `bg-transparent` sin borde.
- logo `Alejandro Blanco` → `#main`.
- links desde `t.nav`; `aria-current` según sección visible con `IntersectionObserver` sobre `section[id]`.
- selector ES/EN con `data-lang`; `aria-pressed`.
- móvil: panel `fixed inset-0` con fondo `surface`, links grandes, focus trap; `Escape`; `aria-expanded`, `aria-controls`.
- targets ≥44px.

`Hero.tsx`:
- `section#main` con `.hero-grid`, `min-h-[78svh]`, `flex flex-col justify-center`.
- H1 con dos `<span className="hero-line">` inline; en desktop se leen en una sola línea, en móvil pueden envolver.
- rol en ámbar; intro max-w-[52ch]; botones. Nada más: sin ubicación, sin año, sin panel de estado.

- [ ] **Step 5: ejecutar tests y corregir**

Run: `npx playwright test tests/hero.spec.ts tests/i18n.spec.ts tests/mobile-menu.spec.ts tests/design-tokens.spec.ts tests/animations.spec.ts --project=chromium --reporter=line`
Expected: PASS. Si el blur del navbar falla contraste, cambiar a `bg-surface` sólido y anotarlo.

- [ ] **Step 6: build y capturas “después”**

Run:
```bash
npm run lint
npm run build
npx playwright test --project=chromium --reporter=line tests/console.spec.ts
node scripts/capture.mjs after
```
Expected: lint/build OK; capturas after en `docs/screenshots/after/`.

- [ ] **Step 7: commit**

```bash
git add src/i18n src/hooks src/components/ui src/components/Navbar.tsx src/components/Hero.tsx src/main.tsx src/App.tsx src/index.css scripts/capture.mjs tests docs/screenshots
git commit -m "feat: rebuild shell, navbar and hero"
```

---

### Task 3: About + Experience

**Files:**
- Rewrite: `src/components/About.tsx`, `src/components/Experience.tsx`
- Create: `tests/sections.spec.ts`
- Modify: `tests/animations.spec.ts`
- Test: `tests/sections.spec.ts`

**Interfaces:**
- Consume: `useLanguage`, `Reveal`, `SectionLabel`.

- [ ] **Step 1: escribir el test que falla**

`tests/sections.spec.ts`:
- `#about` contiene exactamente 2 `p` de contenido (sin contar labels) y una línea con `Linux` + `Immich` + `gym`.
- no contiene `principles` ni `Principles`.
- `#experience` tiene 3 `.exp-item`; cada uno con fecha en mono, rol, empresa, 2–3 `li`; el primero tiene punto `data-current="true"`.
- los textos incluyen `DIGITAL55`, `IT Instructor`, `RTTC`.
- no hay métricas inventadas: no `%`, no `+` seguido de número, no `users`, `clients`, `revenue`.

- [ ] **Step 2: ejecutar y verlo fallar**

Run: `npx playwright test tests/sections.spec.ts --project=chromium --reporter=line`
Expected: FAIL por el copy/estructura vieja.

- [ ] **Step 3: implementar About**

- `section#about` con `.container-page`, grid 12 columnas: label a la izquierda (3), contenido (8, offset 1).
- 2 párrafos de `t.about.paragraphs`, texto secundario, `max-w-[65ch]`.
- borde superior de 1px y línea `t.about.outside` con `text-muted`.
- wrapper `.about-reveal` + `<Reveal>`.

- [ ] **Step 4: implementar Experience**

- `section#experience`; label; timeline `border-l` 1px.
- cada `.exp-item`: grid `[120px_1fr]` en desktop, stack en móvil; fechas Geist Mono 13px; rol 20px; empresa/lugar 15px muted; bullets 15px con `·` o guion, no iconos.
- punto ámbar `data-current="true"` en el rol actual.
- `<Reveal>` por item con delay 0/60/120ms vía `style={{ transitionDelay }}` solo si no reduced-motion.

- [ ] **Step 5: actualizar `tests/animations.spec.ts`**

- `.about-reveal` y `.exp-item`: tras scroll, `getComputedStyle(el).opacity === "1"` y transform resuelto.
- helper `measureTransform()` en `tests/support/reveal.ts`: devuelve `matrix(...).m42` o 0; `expect(abs(ty)).toBeLessThan(1)`.

- [ ] **Step 6: ejecutar y verificar**

Run: `npx playwright test tests/sections.spec.ts tests/animations.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 7: commit**

```bash
git add src/components/About.tsx src/components/Experience.tsx tests/sections.spec.ts tests/animations.spec.ts tests/support/reveal.ts
git commit -m "feat: rebuild about and experience"
```

---

### Task 4: Projects + repos en build time + diagramas

**Files:**
- Create: `scripts/fetch-repos.mjs`, `src/data/repos.json`, `src/lib/repos.ts`, `src/components/ProjectDiagram.tsx`
- Rewrite: `src/components/Projects.tsx`
- Create: `tests/repos-data.spec.ts`, `tests/projects.spec.ts`
- Modify: `tests/support/harness.ts`, `tests/support/serve.mjs`
- Delete: `tests/github-api.spec.ts`, `tests/support/repos.ts`
- Test: `tests/repos-data.spec.ts`, `tests/projects.spec.ts`

**Interfaces:**
- Produce: `RepoData`, `RepoMap`, `REPO_FALLBACK`, `resolveRepo`.
- Consume: `content.projects`, `getRepo`.

- [ ] **Step 1: escribir los tests que fallan**

`tests/repos-data.spec.ts`:
- importa `repos.json` y `resolveRepo`, `REPO_FALLBACK`.
- `Object.keys(repos.repos).sort()` equals `["YouMuDow","cpu8","phishing-domain-detection"]`.
- cada `html_url` empieza por `https://github.com/Ghostalex07/`.
- `resolveRepo({}, "cpu8")` devuelve `REPO_FALLBACK.cpu8`; `resolveRepo(repos.repos, "cpu8").html_url` es la URL real.
- `JSON.stringify(repos)` no contiene `description`, `readme`, `token`, `phone` ni datos personales.

`tests/projects.spec.ts`:
- `openApp(page, { lang: "es" })`; `#projects .proj-card` count 3.
- cada card tiene `data-repo` (`cpu8`, etc.), un `svg[role="img"]` o `[data-diagram]`, descripción, ≥3 `.chip`, link a GitHub.
- el link de cada card coincide con `repos.json`.
- `page.on("request")` registra; ninguna URL contiene `api.github.com`; ninguna response 404.
- diagrama phishing: `locator('[data-diagram="phishing"]').innerText()` contiene `mibanco.es` y no coincide con `/paypal|google|microsoft|amazon|bbva|santander/i`.
- no hay `localStorage` keys de repos (`github-repos`).

- [ ] **Step 2: ejecutar y verlo fallar**

Run: `npx playwright test tests/repos-data.spec.ts tests/projects.spec.ts --project=chromium --reporter=line`
Expected: FAIL: no existen JSON ni diagramas.

- [ ] **Step 3: implementar el script build time**

`scripts/fetch-repos.mjs`:
- `const REPOS = ["cpu8","phishing-domain-detection","YouMuDow"]`.
- lee `GITHUB_TOKEN` opcional y `GITHUB_API_URL` (default `https://api.github.com`).
- `fetch(`${api}/repos/Ghostalex07/${name}`, { headers: { Accept: "application/vnd.github+json", "User-Agent": "alejandro-portfolio-build", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, signal: AbortSignal.timeout(8000) })`.
- si `!res.ok`, lanza; si cualquier repo falla, imprime warning, no escribe y `process.exit(0)`.
- escribe `src/data/repos.json` con `generatedAt` y solo `html_url`, `language`, `stargazers_count`, `pushed_at`.
- `--check`: valida el JSON existente (3 claves, URLs) y sale 1 si falla; no hace red.

Añadir script `"fetch:repos": "node scripts/fetch-repos.mjs"` a `package.json`.

- [ ] **Step 4: implementar `src/lib/repos.ts` y `ProjectDiagram.tsx`**

- `REPO_FALLBACK` con URLs reales y `language`/`stars`/`pushed_at` razonables; `resolveRepo` puro.
- `ProjectDiagram` cambia por `kind`:
  - `cpu8`: SVG 320×200, bloques PC/IR/ALU/RAM, flechas y texto `0x1A`, `ADD`, `R1`.
  - `phishing`: SVG con `mibanco.es` central y variantes `mibanco-login.es`, `mibancoo.es`, `rnibanco.es`; puntuaciones `0.94`, `0.88`, `0.81`; sin marcas reales.
  - `youmudow`: SVG tipo ventana con barra, lista de 3 descargas, barra de progreso y botón `CLI`.
- `aria-hidden="true"` + `focusable="false"`; `data-diagram={kind}`.

- [ ] **Step 5: implementar Projects**

- `section#projects`; label; grid 3/1.
- `.proj-card` con borde/radio 12, `overflow-hidden`; diagrama en `div` con fondo `#141412`; contenido con nombre, descripción, chips, link.
- link `target="_blank" rel="noreferrer"` con `min-h-11`; flecha `ArrowUpRight` de Phosphor.
- sin fetch, sin `useEffect`, sin `useState`, sin localStorage; importa `repos.json` y `resolveRepo`.
- `<Reveal>` por card con delays.

- [ ] **Step 6: actualizar harness y serve**

- `tests/support/harness.ts`: elimina la opción `github` y el route mock; añade `requests: string[]` fixture que escucha `page.on("request")`; `openApp` acepta `{ lang?: "es"|"en" }` y setea `localStorage.lang` + `?lang=`.
- `tests/support/serve.mjs`: añade `public` y `scripts` a `BUILD_INPUTS`; sigue sirviendo `dist` en 4174.
- Borrar `tests/github-api.spec.ts` y `tests/support/repos.ts`.

- [ ] **Step 7: generar JSON y ejecutar tests**

Run:
```bash
npm run fetch:repos
npm run fetch:repos -- --check
npx playwright test tests/repos-data.spec.ts tests/projects.spec.ts --project=chromium --reporter=line
```
Expected: PASS; JSON con datos reales o fallback si no hay red.

- [ ] **Step 8: commit**

```bash
git add scripts/fetch-repos.mjs src/data/repos.json src/lib/repos.ts src/components/ProjectDiagram.tsx src/components/Projects.tsx package.json tests
git commit -m "feat: add build-time project data and diagrams"
```

---

### Task 5: Skills + Certifications

**Files:**
- Rewrite: `src/components/Skills.tsx`, `src/components/Certifications.tsx`
- Create: `tests/skills.spec.ts`, `tests/certifications.spec.ts`
- Modify: `tests/animations.spec.ts`
- Test: `tests/skills.spec.ts`, `tests/certifications.spec.ts`

- [ ] **Step 1: escribir los tests que fallan**

`tests/skills.spec.ts`:
- 4 `.skill-cat`; títulos exactos.
- grupo 1 contiene `Tkinter / CustomTkinter`; ningún grupo contiene `Networking`.
- no hay `%`, `progress`, `role="progressbar"`, `style="width:"`.
- chips `.chip` ≥ 28px alto, radio 999px, 14px de texto; no iconos.

`tests/certifications.spec.ts`:
- 3 `.cert-featured`; nombres `Junior Cybersecurity Analyst`, `AZ-500`, `AWS Academy`.
- lista compacta con 6 entradas; incluye `SC-900`, `MS-900`, `Anthropic`, `Experis`, `Hackathon`, `EF SET`.
- cada una con año; no hay carrusel (`aria-roledescription="carousel"` ausente).

- [ ] **Step 2: ejecutar y verlo fallar**

Run: `npx playwright test tests/skills.spec.ts tests/certifications.spec.ts --project=chromium --reporter=line`
Expected: FAIL por contenido/estructura vieja.

- [ ] **Step 3: implementar Skills**

- `section#skills`; label; grid 2×2 desktop, 1 col móvil.
- `.skill-cat` con título 16px, chips; sin cards ni barras.
- `<Reveal>` por grupo.

- [ ] **Step 4: implementar Certifications**

- `section#certs`; label; 3 `.cert-featured` en grid 3; luego `ul` de 2 columnas con borde superior.
- `cert-reveal` en el contenedor; `<Reveal>`.
- años en mono 13px muted.

- [ ] **Step 5: actualizar animations**

- `.skill-cat` y `.cert-reveal`: opacity 1 + transform resuelto tras scroll.

- [ ] **Step 6: ejecutar y verificar**

Run: `npx playwright test tests/skills.spec.ts tests/certifications.spec.ts tests/animations.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 7: commit**

```bash
git add src/components/Skills.tsx src/components/Certifications.tsx tests/skills.spec.ts tests/certifications.spec.ts tests/animations.spec.ts
git commit -m "feat: rebuild skills and certifications"
```

---

### Task 6: Contacto, footer y CVs sin teléfono

**Files:**
- Create: `src/components/Contact.tsx`, `scripts/build_cv.py`
- Rewrite: `src/components/Footer.tsx`
- Modify: `src/App.tsx`, `src/index.css`
- Delete: `src/components/BackToTop.tsx`
- Create: `public/cv/alejandro-blanco-cv-es.pdf`, `public/cv/alejandro-blanco-cv-en.pdf`
- Create: `tests/contact.spec.ts`, `tests/cv.spec.ts`, `tests/privacy.spec.ts`
- Test: `tests/contact.spec.ts`, `tests/cv.spec.ts`, `tests/privacy.spec.ts`

- [ ] **Step 1: escribir los tests que fallan**

`tests/contact.spec.ts`:
- `#contact` contiene email, GitHub, LinkedIn, `CV ES`, `CV EN` y `Madrid`.
- footer contiene `Código fuente` con la URL del repositorio.
- botón `Copiar` usa `navigator.clipboard.writeText`; el test mockea `navigator.clipboard` con `addInitScript` para no depender de permisos del navegador; tras click, `aria-live` contiene `Copiado` y el texto copiado es `Alejandro.bj007@gmail.com`.
- links externos tienen `target="_blank"` y `rel="noreferrer"`; mailto no.
- footer tiene `Volver arriba` y enlace `#main`.

`tests/cv.spec.ts`:
- `request.get("/cv/alejandro-blanco-cv-es.pdf")` → 200, `content-type` incluye `application/pdf`; idem EN.
- las URLs del hero/contacto terminan en `-es.pdf`/`-en.pdf` según idioma.
- los PDFs existen en `public/cv/`.

`tests/privacy.spec.ts`:
- lee `public/cv/*.pdf` con `pdftotext -layout`; no coincide con `PHONE_RE` ni con `Tel[.:]|Phone|Móvil|Movil`.
- `pdfinfo` no contiene `Author: Alejandro` ni `/home/`, `/Users/`, `C:\`, `alejandro-blanco-portfolio`.
- `git ls-files` no incluye `CV_Alejandro_Blanco_Jimenez*.pdf`.
- lee `src/content/*.ts`, `index.html`, `public/*.txt`, `public/sitemap.xml`, `docs/*.md` y no encuentra `PHONE_RE`; busca `tel:` solo en `src/content`, `index.html` y `public` (los ejemplos de regex del plan no cuentan como enlaces).

- [ ] **Step 2: ejecutar y verlo fallar**

Run: `npx playwright test tests/contact.spec.ts tests/cv.spec.ts tests/privacy.spec.ts --project=chromium --reporter=line`
Expected: FAIL: no existe `#contact` ni `public/cv`.

- [ ] **Step 3: implementar Contact y Footer**

- `section#contact` con heading grande, email como `button` con icono `Copy`/`Check`, `aria-live="polite"`; línea `Madrid`.
- links GitHub/LinkedIn con `ArrowUpRight`; CVs ES/EN.
- footer: copyright, `Código fuente` → repo público, `Volver arriba` → `#main`, sin botón flotante.
- eliminar `BackToTop` de `App.tsx` y borrar el componente.

- [ ] **Step 4: crear `scripts/build_cv.py`**

- ReportLab, A4, una página, mismas secciones que el CV actual.
- Header: nombre, rol, `Tres Cantos, Madrid` + email + LinkedIn + GitHub + portfolio; **sin teléfono**.
- `canvas.setAuthor("")`; `canvas.setCreator("Portfolio CV builder")`; `setTitle("CV — ...")`; `setSubject("...")`.
- Enlaces clickables con `canvas.linkURL` para email/LinkedIn/GitHub/portfolio.
- Escribe `public/cv/alejandro-blanco-cv-es.pdf` y `...-en.pdf`.
- No incluye rutas locales ni `build_cv.py` en metadatos.
- El contenido es fiel al CV actual; solo se elimina el teléfono y se ajustan metadatos.

- [ ] **Step 5: generar y verificar los PDFs**

Run:
```bash
python3 scripts/build_cv.py
pdfinfo public/cv/alejandro-blanco-cv-es.pdf
pdftotext -layout public/cv/alejandro-blanco-cv-es.pdf - | head -30
```
Expected: 1 página A4; `Author` vacío; `Creator: Portfolio CV builder`; sin teléfono; con email/LinkedIn/GitHub.

- [ ] **Step 6: ejecutar tests y verificar**

Run: `npx playwright test tests/contact.spec.ts tests/cv.spec.ts tests/privacy.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 7: commit**

```bash
git add src/components/Contact.tsx src/components/Footer.tsx src/App.tsx src/index.css scripts/build_cv.py public/cv tests/contact.spec.ts tests/cv.spec.ts tests/privacy.spec.ts
git commit -m "feat: add contact section and phone-free CVs"
```

---

### Task 7: eliminar GSAP y Motion; medir bundle

**Files:**
- Modify: `package.json`, `package-lock.json`, `vite.config.ts`, `tests/design-tokens.spec.ts`
- Delete: `src/hooks/useGSAP.ts`
- Create: `tests/bundle.spec.ts`
- Test: `tests/bundle.spec.ts`, `tests/design-tokens.spec.ts`

- [ ] **Step 1: escribir el test que falla**

`tests/bundle.spec.ts`:
- lee `dist/assets`; `expect(files.some(f => /gsap|motion/i.test(f))).toBe(false)`.
- suma gzip de `*.js` con `zlib.gzipSync`; `expect(totalGzip).toBeLessThan(120 * 1024)`.
- `tests/design-tokens.spec.ts` añade: ningún elemento visible combina `font-size < 12px`, `text-transform: uppercase` y `letter-spacing > 1px`; los metadatos mono miden ≥ 12px.
- suma gzip de `*.css`; `expect(cssGzip).toBeLessThan(12 * 1024)`.
- `expect(builtHtml).not.toContain("api.github.com")`.

- [ ] **Step 2: ejecutar y verlo fallar**

Run: `npm run build && npx playwright test tests/bundle.spec.ts tests/design-tokens.spec.ts --project=chromium --reporter=line`
Expected: FAIL por `motion`/`gsap`, tamaño o micro-tipografía.

- [ ] **Step 3: eliminar dependencias y código**

- `npm uninstall gsap motion`.
- borrar `src/hooks/useGSAP.ts`.
- `vite.config.ts`: quitar `manualChunks` y `chunkSizeWarningLimit`.
- revisar que ningún componente importe `gsap`, `motion` o `useGSAP`.

- [ ] **Step 4: build y test**

Run: `npm run lint && npm run build && npx playwright test tests/bundle.spec.ts tests/design-tokens.spec.ts --project=chromium --reporter=line`
Expected: PASS; sin assets `gsap`/`motion`; JS total < 120 kB gzip; CSS < 12 kB gzip; sin micro-tipografía.

- [ ] **Step 5: registrar cifras**

Guardar salida de `npm run build` en `docs/redesign-report.md` (se completa en Task 9) con raw/gzip de cada asset y comparación con la tabla baseline.

- [ ] **Step 6: commit**

```bash
git add package.json package-lock.json vite.config.ts tests/bundle.spec.ts tests/design-tokens.spec.ts
git commit -m "perf: remove gsap and motion"
```

---

### Task 8: metadatos, OG, 404, accesibilidad y enlaces

**Files:**
- Modify: `index.html`, `public/404.html`, `public/og.png`, `public/sitemap.xml`
- Create: `tests/accessibility.spec.ts`, `tests/metadata.spec.ts`, `tests/links.spec.ts`
- Modify: `package.json` (devDependency `@axe-core/playwright`)
- Test: `tests/accessibility.spec.ts`, `tests/metadata.spec.ts`, `tests/links.spec.ts`

- [ ] **Step 1: escribir los tests que fallan**

`tests/accessibility.spec.ts`:
- `new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze()`.
- `violations.filter(v => ["critical","serious"].includes(v.impact))` → `[]`.
- repetir en ES y EN, 390 y 1440; abrir menú móvil y repetir.
- teclado: Tab desde el inicio alcanza skip link; Enter salta a `#main`; foco visible.

`tests/metadata.spec.ts`:
- `title`, `meta[name=description]`, `meta[property="og:title"]`, `og:description`, `og:image`, `og:locale`, `og:locale:alternate`, `twitter:card`.
- `link[rel="canonical"]`, `link[hreflang="es"]`, `hreflang="en"`, `hreflang="x-default"`.
- JSON-LD parseable; `@type=Person`; `sameAs` incluye GitHub/LinkedIn; `knowsAbout` incluye `QA Automation`; `alumniOf` UNIE + AGH; no teléfono.
- `meta[name=robots]` contiene `noai, noimageai`.
- `/og.png` carga y mide 1200×630.
- `/404.html` responde 404 y contiene enlace a `/`.

`tests/links.spec.ts`:
- todos los `a[href^="#"]` tienen target existente.
- GitHub, LinkedIn y mailto con los valores reales.
- CVs 200 y PDF.
- `/favicon.svg`, `/robots.txt`, `/sitemap.xml`, `/ai.txt`, `/humans.txt`, `/.well-known/security.txt` → 200.
- ninguna URL `http://`; ninguna `tel:`.

- [ ] **Step 2: ejecutar y verlo fallar**

Run: `npx playwright test tests/accessibility.spec.ts tests/metadata.spec.ts tests/links.spec.ts --project=chromium --reporter=line`
Expected: FAIL por metadatos/OG/axe.

- [ ] **Step 3: implementar metadatos**

`index.html`:
- title `Alejandro Blanco — Full-stack developer, QA & security` (o el copy final).
- description corta con Madrid, full-stack, QA, security.
- OG/Twitter actualizados; `og:image:alt` como `property`; `og:locale` `es_ES` y `en_US`; `og:locale:alternate`.
- `link rel="canonical" href="https://ghostalex07.github.io/Portfolio/"`.
- `link rel="alternate" hreflang="es|en|x-default"`.
- JSON-LD Person: `sameAs` GitHub/LinkedIn; `knowsAbout` con TypeScript, Angular, QA, Playwright, Selenium, security; `alumniOf` UNIE + AGH; sin teléfono.
- mantener `noai, noimageai` y comentarios anti-AI; quitar preconnect/dns-prefetch de `api.github.com`.
- `theme-color` `#0b0b0c`.

`public/og.png`:
- regenerar 1200×630 con fondo tinta, nombre, rol y acento ámbar; sin teléfono.
- se puede generar con un SVG temporal + `rsvg-convert`/`chromium`; si no hay herramienta, usar Playwright screenshot de un HTML local 1200×630.

`public/404.html`:
- mismo lenguaje visual, enlace a `/Portfolio/`, sin dependencias.

- [ ] **Step 4: axe y correcciones**

- `npm install -D @axe-core/playwright`.
- ejecutar axe; corregir contraste, nombres accesibles, landmarks, headings, foco, `aria-*`.
- si el navbar blur genera falso positivo o contraste insuficiente, cambiar a sólido.

- [ ] **Step 5: ejecutar y verificar**

Run: `npx playwright test tests/accessibility.spec.ts tests/metadata.spec.ts tests/links.spec.ts --project=chromium --reporter=line`
Expected: PASS.

- [ ] **Step 6: commit**

```bash
git add index.html public/404.html public/og.png public/sitemap.xml package.json package-lock.json tests/accessibility.spec.ts tests/metadata.spec.ts tests/links.spec.ts
git commit -m "feat: update metadata, assets and accessibility"
```

---

### Task 9: CI, docs, Lighthouse y capturas finales

**Files:**
- Modify: `.github/workflows/deploy.yml`, `playwright.config.ts`, `README.md`, `AGENTS.md`
- Create: `docs/DESIGN.md`, `docs/redesign-report.md`, `docs/lighthouse/mobile.json`, `tests/responsive.spec.ts`
- Test: suite completa; Lighthouse.

- [ ] **Step 1: actualizar Playwright para Firefox/WebKit**

`playwright.config.ts`:
- `chromium`, `firefox` y `webkit`: todos los tests.
- mantener `webServer` y `baseURL`; `fullyParallel`; retries 1 en CI.
- `tests/responsive.spec.ts`: a 320, 390, 768, 1024, 1440 y 1920, `document.documentElement.scrollWidth <= window.innerWidth + 1`; el H1 no se sale; el contenido principal mide ≤ 1120px + padding; el menú móvil solo aparece < 768.
- CI instala los 3 navegadores.

- [ ] **Step 2: actualizar workflow**

`.github/workflows/deploy.yml`:
- test job: `npx playwright install --with-deps chromium firefox webkit`; `sudo apt-get update && sudo apt-get install -y poppler-utils`; `npm test`.
- build job: `npm run fetch:repos` con `GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}`; `npm run build`; deploy `dist` a `gh-pages`.
- si `fetch:repos` falla, el JSON committed se usa; el build no se rompe.
- permisos actuales de Pages se mantienen.

- [ ] **Step 3: documentación**

`README.md`: stack, scripts (`fetch:repos`, `build_cv.py`), estructura, cómo cambiar contenido ES/EN, cómo correr tests y Lighthouse.
`AGENTS.md`: convenciones nuevas — contenido en `src/content`, no hardcodear copy, no teléfono, no marcas reales en diagramas, reveals transform-only, build-time repos, CVs.
`docs/DESIGN.md`: paleta, tipografía, espacio, componentes, movimiento, accesibilidad, i18n, reglas de contenido.
`docs/redesign-report.md`: baseline vs después, tabla de bundles, resultados de lint/build/tests/Lighthouse, capturas before/after, riesgos y próximos pasos.

- [ ] **Step 4: Lighthouse**

Run:
```bash
npm run build
npm run preview -- --port 4175 --host 127.0.0.1 &
CHROME_PATH=$(node -e "console.log(require('playwright').chromium.executablePath())") \
npx --yes lighthouse http://127.0.0.1:4175/ \
  --only-categories=performance,accessibility,best-practices,seo \
  --form-factor=mobile --screenEmulation.mobile \
  --output=json --output-path=docs/lighthouse/mobile.json \
  --chrome-flags="--headless --no-sandbox --disable-gpu" --quiet
```
Expected: Performance ≥95, Accessibility 100, Best Practices 100, SEO 100. Si no, corregir y repetir.

- [ ] **Step 5: capturas finales**

```bash
node scripts/capture.mjs after
```
Expected: 1440, 1024, 768, 390, 320 en ES/EN; sin overflow; contenido visible.

- [ ] **Step 6: verificación completa**

```bash
npm run lint
npm run build
npm test
npm run fetch:repos -- --check
pdftotext -layout public/cv/alejandro-blanco-cv-es.pdf - | rg -nE 'Tel[.:]|Phone|Móvil|Movil|(?:\+34[[:space:].-]?)?(6|7)[0-9]{2}[[:space:].-]?[0-9]{3}[[:space:].-]?[0-9]{3}' || true
rg -n 'opacity:\s*0' src public index.html || true
pdfinfo public/cv/alejandro-blanco-cv-es.pdf | rg -n 'Author|Creator|Producer'
git diff --check
git status --short
```
Expected: lint/build OK; tests verdes; `fetch:repos --check` OK; grep de teléfono sin resultados; `Author` vacío; `Creator: Portfolio CV builder`; sin errores de whitespace.

- [ ] **Step 7: commit**

```bash
git add .github playwright.config.ts README.md AGENTS.md docs
git commit -m "docs: document redesign and verification"
```

---

## 8. Matriz de verificación

| Requisito | Test / comando | Tarea |
|---|---|---|
| Copy ES/EN y paridad | `tests/content.spec.ts` + `tests/i18n.spec.ts` | 1, 2 |
| Sin teléfono | `tests/privacy.spec.ts` + `pdftotext`/`pdfinfo` | 6, 9 |
| Sin marcas reales | `tests/reveal`/`tests/projects.spec.ts` | 4 |
| Repos build time | `tests/repos-data.spec.ts` + `tests/bundle.spec.ts` | 4, 7 |
| Sin runtime GitHub | `tests/projects.spec.ts` (requests) | 4 |
| Tkinter / CustomTkinter, sin Networking | `tests/skills.spec.ts` | 5 |
| Reveals transform-only | `tests/animations.spec.ts` + `tests/reduced-motion.spec.ts` | 2, 3, 5 |
| Accesibilidad AA | `tests/accessibility.spec.ts` | 8 |
| Teclado / menú móvil | `tests/mobile-menu.spec.ts` | 2 |
| Contraste | axe + `tests/design-tokens.spec.ts` | 2, 8 |
| CVs descargables | `tests/cv.spec.ts` | 6 |
| Metadatos/JSON-LD/OG | `tests/metadata.spec.ts` | 8 |
| Enlaces/assets | `tests/links.spec.ts` | 8 |
| Bundle sin GSAP/Motion | `tests/bundle.spec.ts` | 7 |
| Lighthouse ≥95 | `docs/lighthouse/mobile.json` | 9 |
| Responsive 320–1920 | `tests/responsive.spec.ts` + capturas | 9 |
| CI Pages | workflow + build local | 9 |

---

## 9. Execution

- Rama: `redesign` (ya creada). No tocar `main`.
- Un commit por tarea; el plan se commitea solo después del OK.
- Método aprobado: **Native**. Implemento las tareas 1–9 en esta sesión; al final, revisión independiente.
- **Checkpoint obligatorio:** al terminar tokens + navbar + hero (final de Task 2), parar y enseñar capturas a 390 px y 1440 px en ES y EN antes de continuar con About.
- No se hace push ni merge sin pedirlo.
- Al final: lint, build, tests completos, Lighthouse y checklist de la sección 9.
