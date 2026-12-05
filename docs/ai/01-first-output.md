# AI exchange 01 — First usable output (Iteration 1)

- Date: 2026-12-05, ~19:55–20:40 (Asia/Almaty)
- Tool / model: Claude (claude.ai agent workspace) — Claude Opus 5.5
- Input: `01-initial-prompt.md`

## What the assistant produced

A complete Vite + React 19 + TypeScript project (delivered as `personal_website_iter1.zip`):

- Routing with language prefix `/kk|ru|en|fr/…`, root redirect (saved → browser → en), localized 404.
- Layout: sticky header with numbered navigation, language switcher, theme toggle, focus-trapped mobile menu, footer, skip link; `<html lang>`, title, meta description and hreflang links updated per page.
- Home: golden-rectangle hero tiled into 9 Fibonacci squares, tiles as navigation, animated squares + golden spiral, canvas neural-network background reacting to the cursor.
- Education (cards, plotted timeline f(t), learning portfolio with ARIA tabs), Projects (internship + 4 projects with animated loss curves), Activities (achievements, club, hobbies, skills embedding plot), Plans (gradient-descent plot with rolling ball), Contact (validated form, links, e-mail revealed on click), Privacy.
- All texts in `src/locales/en.json` and `ru.json`; `kk.json` and `fr.json` contain English placeholders (Iteration 2).
- `public/.htaccess` (HTTPS, SPA rewrite excluding `/api/`, UTF-8, security headers, caching), `README.md`, `AGENTS.md`.

## Deviations from the prompt (and why)

| Prompt asked for | Delivered | Reason |
|---|---|---|
| React Router, i18next, Tailwind, Motion, lucide-react | Own router, own I18nProvider, plain CSS, CSS/SVG/canvas animations, own SVG icons | Only 8 flat routes and simple lookups; smaller bundle (≈ 94 KB gzip); fewer licenses; every line explainable; the assistant could build and test it offline. Recorded as design decision D-05. |
| Theme default unspecified in FR-13 (OS setting) | Dark by default, choice remembered | Prompt asked for "dark default"; FR-13 updated. |

## How the output was verified before hand-over

The assistant bundled the project with esbuild in its sandbox (fonts stubbed), served it with an SPA fallback and checked it in headless Chrome:

| Check | Result |
|---|---|
| Console errors on 8 pages × desktop/mobile, light/dark | none |
| Horizontal scroll at 375 px, 360 px, 1440 px | none |
| AC-01 language switch keeps page, `<html lang>` updated | pass |
| AC-02 root redirects to saved language | pass |
| AC-04 external links have `rel="noopener noreferrer"` | pass |
| AC-05 mobile menu lists 6 pages, closes after choice | pass (after fix, see below) |
| AC-06 invalid e-mail → localized error, no request, focus on first invalid field | pass |
| AC-08 server unavailable → localized error, text kept | pass |
| AC-09 first Tab focuses "Skip to content" | pass |
| AC-10 reduced motion → final state immediately | pass |
| AC-12 e-mail absent from HTML until "Show e-mail" | pass |
| AC-13 `/ru/unknown-page` → Russian 404, localized title | pass |
| Bundle size | JS 94 KB gzip, CSS 6 KB gzip |

## Defects found and fixed during generation

1. **Golden spiral arcs stopped half-way.** Cause: `vector-effect: non-scaling-stroke` changes how `stroke-dasharray` is measured, so `pathLength="1"` no longer matched. Fix: removed `vector-effect` from dash-animated paths.
2. **Mobile menu did not cover the page.** Cause: the header's `backdrop-filter` creates a containing block, so the `position: fixed` overlay was clipped to the header. Fix: the menu is rendered into `<body>` with `createPortal`.
3. **Timeline ticks were placed at mid-year**, which made "Now" look like 2026.5. Fix: ticks at the start of each year.

Screenshots: `docs/screenshots/iteration1/`.

## Student's evaluation

_To be filled in by the student after running the project locally: what works, what you changed, what you would ask the AI next._
