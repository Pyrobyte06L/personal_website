# T3. Software Design

Document version: 1.0 — 2026-12-05

---

## 1. Sitemap

Source: `docs/diagrams/sitemap.mmd` · Image: `docs/diagrams/png/sitemap.png`

Every main page exists under four language prefixes: `/kk/…`, `/ru/…`, `/en/…`, `/fr/…`.

| Route | Page | Main content | Requirements |
|---|---|---|---|
| `/` | — | Redirect to saved language, else browser language, else `/en/` | FR-03 |
| `/:lang/` | Home | Intro, highlights, links to sections | FR-04 |
| `/:lang/education` | Education | KBTU, major, high school, learning portfolio | FR-05 |
| `/:lang/projects` | Projects | Internship and projects | FR-06 |
| `/:lang/activities` | Activities | Achievements, extracurricular, hobbies | FR-07 |
| `/:lang/plans` | Plans | Study and career plans | FR-08 |
| `/:lang/contact` | Contact | Form, links, protected e-mail | FR-09, FR-10 |
| `/:lang/privacy` | Privacy | Privacy statement | FR-11 |
| any other | 404 | Localized "not found" with links | FR-12 |

## 2. Wireframes (low fidelity)

Source: `docs/wireframes/wireframes.html` · Images in `docs/wireframes/`

| Desktop (1200 px) | Mobile (375 px) |
|---|---|
| `desktop-home.png` — header with navigation, language selector and theme toggle; intro + decorative mountain contour block; highlight cards; section links | `mobile-home.png` — compact header (language + menu button); cards in one column |
| `desktop-education.png` — timeline (KBTU, school) + learning portfolio with Completed / In progress / Planned tabs | `mobile-menu.png` — full-screen menu with all pages, four language buttons and theme toggle |
| `desktop-contact.png` — form with inline validation; contact links; "Show e-mail" button; privacy note | `mobile-projects.png` — project cards with stack tags and GitHub links |

## 3. Architecture

Source: `docs/diagrams/component-diagram.mmd` · Image: `docs/diagrams/png/component-diagram.png`

The site is a **single-page application (SPA) built into static files**, plus **one PHP endpoint** for the contact form.

- **Client (browser):** React 19 + TypeScript, built by Vite into `index.html` and hashed files in `assets/`. A small History-API router (`src/router/`) handles navigation without page reloads; an own `I18nProvider` (`src/i18n/`) provides translations with English fallback (see D-05).
- **Server (InfinityFree, Apache + PHP 8.4):** serves the static files; `.htaccess` forces HTTPS, rewrites unknown paths to `index.html` (so `/kk/projects` works on reload), sets UTF-8 and security headers. `api/contact.php` validates and stores contact messages.
- **Database (MySQL on InfinityFree):** one table, `messages`.

### Project structure

```
personal_website/
├── index.html                 # Vite entry, <html lang> updated at runtime
├── public/
│   ├── .htaccess              # HTTPS, SPA rewrite, headers, UTF-8
│   ├── favicon.svg
│   └── api/
│       ├── contact.php        # POST endpoint
│       └── .htaccess          # denies access to config.php
├── server/                    # NOT deployed automatically
│   ├── schema.sql             # CREATE TABLE messages (run once in phpMyAdmin)
│   └── config.example.php     # template; the real htdocs/api/config.php exists only on the server
├── src/
│   ├── main.tsx, App.tsx      # bootstrap + page selection
│   ├── router/                # Router.tsx (History API, <Link>), routes.ts
│   ├── i18n/                  # language list, detection, I18nProvider
│   ├── locales/               # kk.json, ru.json, en.json, fr.json  (ALL texts)
│   ├── data/                  # projects.ts, subjects.ts, links.ts (non-text data: URLs, stack, years)
│   ├── components/            # Header, Nav, LanguageSwitcher, ThemeToggle, Footer, Section, Card, Reveal, ContactForm …
│   ├── pages/                 # Home, Education, Projects, Activities, Plans, Contact, Privacy, NotFound
│   └── styles/                # tokens, base, layout, components, home, pages, motion
├── docs/                      # requirements, design, diagrams, tests, AI log, screenshots
├── README.md, AGENTS.md, LICENSE
```

**Content separation (NFR-07):** components contain no human-readable text. All texts are keys in the locale JSON files; non-text facts (URLs, technology names, years) are in `src/data/`. Adding a language = adding one JSON file and one entry in the language list.

## 4. Navigation

- Desktop: horizontal navigation in the header, current page highlighted (`aria-current="page"`).
- Mobile (< 768 px): menu button opens a full-screen menu; it closes on page selection or Escape; focus stays inside while open.
- Footer on every page: GitHub, LinkedIn, Privacy, language selector.
- "Skip to content" link is the first focusable element (NFR-02).
- Every main page is one click away from any other page (NFR-06).

## 5. Language-switching mechanism

Sequence diagram: `docs/diagrams/sequence-language-switch.mmd` · Image: `docs/diagrams/png/sequence-language-switch.png`

1. The language is the **first segment of the URL** (`/kk/projects`). The URL is the single source of truth.
2. `LanguageSwitcher` replaces only that segment and navigates: `/en/projects` → `/kk/projects`, so the visitor stays on the same page (FR-02).
3. `LangLayout` reads the `lang` route parameter, validates it (unknown → `/en/`), passes `lang` to the `I18nProvider`, sets `document.documentElement.lang`, updates `<title>` and the meta description, and saves the choice to `localStorage`.
4. The root `/` redirects to the saved language, otherwise to the browser language if supported, otherwise to English (FR-03).
5. Server responses from the API contain **error codes**, not text (`"email_invalid"`); the client translates them, so validation messages exist in all four languages without duplicating them in PHP.

## 6. Storage approach

| Data | Where | Why |
|---|---|---|
| Page texts (4 languages) | `src/locales/*.json`, bundled at build time | No database needed for static content; versioned in Git |
| Structured facts (projects, subjects, links) | `src/data/*.ts` | Typed, reused by all languages |
| Language and theme preference | Browser `localStorage` (`lang`, `theme`) | Per-visitor convenience; no cookies, nothing sent to the server |
| Contact messages | MySQL table `messages` (id, name, email, message, lang, ip_hash, created_at) | Only server-side data; read by the owner in phpMyAdmin |
| DB credentials | `htdocs/api/config.php` on the server only (template in `server/config.example.php`) | Excluded from Git (NFR-05) |

The visitor's IP address is not stored in plain form: only a salted SHA-256 hash is kept, to enforce the rate limit.

## 7. Contact form flow and security design

Sequence diagram: `docs/diagrams/sequence-contact-form.mmd` · Image: `docs/diagrams/png/sequence-contact-form.png`

- Client-side validation for fast feedback; **server-side validation is authoritative** (never trust the client).
- Limits: name 2–80 characters, valid e-mail ≤ 120, message 10–2000.
- Honeypot field `website`, hidden from people; if filled, the request is silently accepted and discarded.
- Rate limit: at most 3 messages per IP hash per 10 minutes → HTTP 429.
- PDO with prepared statements (no SQL injection); messages are never rendered on a public page (no stored XSS).
- Only `POST` with `Content-Type: application/json` accepted; body size limited.
- Errors are logged on the server, and the client receives a generic code (no stack traces).

## 8. Design decisions and trade-offs

**D-01 — React SPA built to static files vs. hand-written HTML pages vs. Astro**
- *Chosen:* React + Vite SPA.
- *Pros:* reusable components (header, cards) instead of copying markup into 6 pages × 4 languages = 24 HTML files; one JSON per language; smooth navigation and animations; the student already knows component frameworks (Angular).
- *Cons:* requires JavaScript; first load downloads a JS bundle; titles and `lang` are set at runtime, so crawlers that do not run JS see only the default language; an `.htaccess` rewrite is required.
- *Alternatives:* plain HTML/CSS is the simplest and fastest to host but duplicates every page per language and makes consistency hard (24 files to keep in sync). Astro would generate a separate static HTML page per language (better SEO, works without JS) but adds a new framework under deadline pressure.

**D-02 — Language in the URL path vs. only in localStorage**
- *Chosen:* path prefix (`/kk/…`).
- *Pros:* every language version has its own shareable URL; reload keeps the language; the teacher can open `/kk/education` directly; easy to test.
- *Cons:* every link must include the prefix (solved by a helper); more routes.
- *Alternative:* storing the language only in localStorage keeps URLs short, but a shared link opens in a different language and pages cannot be tested by URL.

**D-03 — Own PHP endpoint + MySQL vs. third-party form service vs. `mailto:` only**
- *Chosen:* own PHP endpoint storing messages in MySQL.
- *Pros:* no data sent to third parties; full control of validation and localized errors; works within InfinityFree limits (PHP `mail()` is restricted there).
- *Cons:* the owner must check messages in phpMyAdmin (no e-mail notification); more code to secure.
- *Alternatives:* services like Formspree send e-mails but process visitors' data on an external server and need an account; `mailto:` only needs no code but exposes the address and offers no validation.

**D-04 — No authentication**
- *Chosen:* no login; nothing private is published, so there is nothing to protect.
- *Trade-off:* a private area (e.g. photos) is impossible, but the brief gives no credit for a cosmetic login, and a real one would need password hashing, sessions, CSRF protection and a threat model.

**D-05 — Minimal dependencies: own router, i18n layer and CSS instead of libraries** *(Iteration 1, changed from the initial prompt)*
- *Initial plan (prompt):* React Router, i18next/react-i18next, Tailwind CSS, Motion and lucide-react.
- *Chosen:* only React + Vite + fonts. Routing is a ~70-line History-API router (`src/router/`), translations a ~60-line provider with English fallback (`src/i18n/`), styling is plain CSS with design tokens, animations use CSS keyframes, SVG and canvas, icons are hand-drawn SVG.
- *Pros:* the site has only 8 flat routes and simple string lookups, so the libraries would add size and configuration without real benefit; every line can be explained in the demo; fewer licenses and supply-chain risk; JS bundle ≈ 94 KB gzip.
- *Cons:* no ready-made features such as nested routes, pluralization rules or route loaders; the custom code must be maintained and tested by the owner.
- *Why the change:* the bespoke golden-ratio design needs mostly custom CSS/SVG anyway, and the AI assistant could build and verify the dependency-light version in its own environment before handing it over.

## 9. Visual concept — "Golden ratio meets machine learning"

Hi-fi concept: `docs/mockups/home-desktop-concept.png` (source `home-desktop-concept.html`).

The first low-fi wireframe was judged too plain by the owner. The visual identity was redesigned around the **Fibonacci / golden spiral** (a personal symbol of the owner) and mathematics/ML imagery:

- **Home hero = golden rectangle (1 : φ).** It is tiled into Fibonacci squares (89, 55, 34, 21, 13, 8 …). The largest square holds the introduction; the next squares are navigation tiles (Projects, Education, Activities, Plans, Contact), so the layout itself follows the golden ratio.
- **Palette:** deep navy background, warm "gold" accent (φ → golden), light text; a light theme with the same accent.
- **Typography:** serif headings (mathematical-paper feel), monospace for numbers, formulas and labels (`§2`, `φ ≈ 1.618`), sans-serif body text.
- **Background:** faint coordinate grid and a sparse neural-network graph.

**Planned animations** (all disabled or reduced when `prefers-reduced-motion` is set, NFR-02):

| Where | Animation |
|---|---|
| Home, on load | Fibonacci squares appear in order 1, 1, 2, 3, 5 …, then the golden spiral draws itself (SVG stroke animation); the name fades in |
| Home tiles | On hover/focus, the tile lifts and its arc of the spiral glows |
| Background | Neural-network nodes react to the cursor; signal pulses travel along edges ("forward pass") |
| Projects | Each card has a small loss curve that animates as it scrolls into view |
| Education | The timeline is drawn as a plotted curve f(t) with points for each semester |
| Activities / skills | Skills shown as points in a 2-D "embedding space", grouped into clusters (ML, Web, Systems, Languages) |
| All pages | Sections revealed on scroll with a staggered fade; page transitions between routes |

On mobile the hero becomes a single column: the spiral stays as a background element and the tiles stack vertically.

## 10. Reused components and licenses

| Component | Purpose | License |
|---|---|---|
| React, React DOM | UI library | MIT |
| Vite | Dev server and build tool | MIT |
| TypeScript, @types/react, @types/react-dom | Typed JavaScript | Apache-2.0 / MIT |
| Fontsource: Inter, Noto Serif, JetBrains Mono | Self-hosted fonts with Cyrillic and Kazakh letters | SIL OFL 1.1 |

Router, translation layer, icons, animations and illustrations are original code (see D-05). The project itself is published under the MIT License (`LICENSE`).
