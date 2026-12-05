# T4. Vibe-coded Implementation and T5. Multilingual Experience

Document version: 1.0 — 2026-12-05

## 1. Implementation workflow

1. **Context first.** Before any code was generated, requirements (`01`), privacy review (`02`) and design (`03`, mockup) were written and approved.
2. **Initial prompt.** The exact prompt (`docs/ai/01-initial-prompt.md`) gave the AI the requirement IDs, design documents, repository map, hosting constraints and acceptance criteria (context engineering).
3. **First usable output.** A complete Vite + React + TypeScript project (`docs/ai/01-first-output.md`), verified by the AI in headless Chrome (16 acceptance checks) before hand-over, then run locally by the student (`screenshots/iteration1/local-0*.png`).
4. **Iterations.** Iteration 1 (MVP, EN/RU) → defects found by the student → Iteration 2 (KK/FR, fixes, PHP API) → deployment → agentic review → fixes. Every step is a separate commit.
5. **Inspection and clean-up.** Generated files were inspected; placeholder Kazakh/French texts were replaced; invented facts were never accepted (unknown repository links were left pointing to the GitHub profile until the student supplied the real URLs); dead code found in the review was removed; no secrets are in the repository.

## 2. Repository

https://github.com/Pyrobyte06L/personal_website — public, MIT license, `README.md` (features, commands, deployment, dependencies and licenses), `AGENTS.md` (scope, commands, hard rules, conventions, acceptance criteria, release checklist).

| Path | Content |
|---|---|
| `index.html`, `public/` | Entry HTML; `.htaccess` (HTTPS, SPA rewrite, headers), `assets/.htaccess` (cache), `theme-init.js`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `api/contact.php`, `api/.htaccess` |
| `src/router`, `src/i18n` | Own History-API router and translation provider (D-05) |
| `src/locales/{kk,ru,en,fr}.json` | **All** human-readable text (285+ keys, identical in every file) |
| `src/data` | Facts without text: links, projects, subjects, skills, timeline |
| `src/components`, `src/pages` | UI components and one component per page |
| `src/styles` | Design tokens, base, layout, components, home, pages, reduced motion |
| `server/` | `schema.sql`, `config.example.php` (not deployed) |
| `docs/` | Requirements, privacy, design, diagrams (Mermaid sources + PNG), wireframes, mockup, tests, AI evidence, screenshots |

### Commit history (main)

| # | Commit message |
|---|---|
| 1 | Initial commit (README, LICENSE, .gitignore) |
| 2 | docs: add requirements baseline and privacy/ethics review (T1, T2) |
| 3 | docs: add design, Mermaid diagrams, wireframes and hi-fi concept (T3) |
| 4 | chore: scaffold Vite + React + TypeScript project with .htaccess |
| 5 | feat: language-prefixed routing and i18n with EN/RU texts |
| 6 | feat: golden-ratio home, content pages and animations (iteration 1) |
| 7 | docs: add README, AGENTS.md, AI log and iteration 1 screenshots |
| 8 | feat(i18n): add complete Kazakh and French translations |
| 9 | fix(plans): compute step markers from the curve so they lie on it |
| 10 | docs: record defect report, fixes and iteration 2 screenshots |
| 11 | feat(projects): link each project card to its GitHub repository |
| 12 | fix(education): keep axis label inside the plot in all languages |
| 13 | fix(home): show an icon in the smallest golden tile instead of clipped text |
| 14 | docs: record axis/tile defects and evidence screenshots |
| 15 | feat(api): add contact endpoint with validation, honeypot and rate limit |
| 16 | docs: document contact API, deployment steps and API test log |
| 17 | chore: ignore release archive |
| 18–23 | review fixes: router (R-03), a11y/theme (R-02, R-07), SEO/caching (R-04, R-11), API (R-06, R-12, R-13), refactor (R-05, R-08, R-09, R-10, R-14, R-15), docs |
| 24 | docs: final report, AI evidence, reflection (tagged `v1.0.0`) |

### Key implementation details

- **Semantic HTML:** `header`, `nav` (unique labels), `main`, `section`/`article`, `footer`, headings in order, lists for lists, `figure`/`figcaption` for plots, real `<a href>` for every link.
- **Content separated from presentation:** components contain no human-readable text; facts live in `src/data`, sentences in the locale files, visuals in CSS tokens.
- **Animations:** CSS keyframes (Fibonacci squares, spiral drawing with `pathLength`), SVG plots, a canvas neural network that pauses off-screen and in background tabs; everything has a reduced-motion fallback.
- **PHP:** one endpoint, prepared statements, server-side validation, honeypot, hashed-IP rate limit, codes instead of texts in responses.

## 3. Multilingual experience (T5)

| Requirement | Implementation | Evidence |
|---|---|---|
| Complete kk / ru / en (+ fr) versions of content, navigation, buttons, validation messages, metadata | Four JSON files with identical key sets (checked by script); validation errors are translated codes; titles and meta descriptions per page and language | T-03, T-15, `docs/ai/02-defect-fix-translations.md` |
| Switch from every main page without getting lost | Language is the first URL segment; the switcher changes only the prefix (`/en/projects` → `/kk/projects`); available in the header, the mobile menu and the footer | T-02 (84/84), T-13 |
| Consistent structure and terminology | Same keys and page structure in every language; official English course titles kept in all languages and marked `lang="en"` | review R-08 |
| Correct page language and UTF-8 | `<html lang>` updated per language; `AddDefaultCharset UTF-8`; `<meta charset="UTF-8">`; fonts with Cyrillic-extended coverage | T-02, T-04, D-11 (deployed Kazakh page) |
| Own review of translations | Russian: native; English: C1; French: B1 (with French typography: non-breaking spaces before `: ; ! ?` and inside « »); Kazakh: AI-assisted translation reviewed by the student (A2), recorded as a limitation | `docs/04-testing.md` §7 |
| Additional language | French (`/fr/…`), motivated by the plan to study in France | — |
