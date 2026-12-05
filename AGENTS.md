# AGENTS.md — instructions for AI coding assistants

This file tells an AI agent (or a new contributor) how to work on this repository.

## Scope

Personal website of Miroslav Sklyar for TSIS #01 (Software Engineering, KBTU).
In scope: 6 main pages + Privacy + 404, four languages (kk, ru, en, fr), contact form, light/dark theme.
Out of scope: authentication, CMS, blog, analytics, photos, sending e-mail from the server.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/  (upload contents to InfinityFree htdocs/)
npm run typecheck
php -l public/api/contact.php   # syntax check of the API
```

## Hard rules

1. **No invented facts.** Every statement about the owner must come from `docs/` or the locale files already approved by the owner. Never add awards, places, numbers, dates or skills.
2. **Privacy.** Never publish: phone number, home address, grades/GPA, transcripts or other documents, photos, CV file. The e-mail must not appear as plain text in HTML (use `revealEmail()` in `src/data/site.ts`).
3. **No hard-coded UI text.** All human-readable strings live in `src/locales/{kk,ru,en,fr}.json` with identical keys. Add a key to all four files at once.
4. **Facts vs. text.** URLs, technology names, years and ids go to `src/data/`; sentences go to the locale files.
5. **Accessibility.** Semantic elements, labels for every control, visible focus, contrast ≥ 4.5:1, `aria-hidden` on decorative SVG/canvas, every animation must have a reduced-motion fallback (`src/styles/motion.css`, `prefersReducedMotion()`).
6. **Responsive.** No horizontal scroll from 360 px to 1920 px.
7. **Dependencies.** Keep them minimal. Any new package must be listed with its license in `README.md` and justified in `docs/03-design.md`.
8. **Secrets.** Never commit `config.php` (it lives only on the server as `htdocs/api/config.php`) or any password/token. Only `server/config.example.php` is committed.

## Conventions

- TypeScript + React function components, one component per file in `src/components/` or `src/pages/`.
- Internal links use `<Link to={pathFor(lang, page)}>`; language switching uses `switchLangPath()`.
- CSS: design tokens in `styles/tokens.css`; BEM-like class names (`block__element--modifier`).
- Commit messages: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).

## Acceptance criteria (summary — full list in docs/01-requirements.md)

| ID | Check |
|---|---|
| AC-01 | `/en/projects` → choose Қазақша → `/kk/projects`, Kazakh text, `<html lang="kk">` |
| AC-02 | Saved language is used when opening `/` |
| AC-03 | Education page shows KBTU, major, years, high school, subjects with descriptions |
| AC-04 | Project cards show title, description, stack, status; external links have `rel="noopener noreferrer"` |
| AC-05 | At 375 px the menu shows all pages and languages and closes after a choice; no horizontal scroll |
| AC-06 | Invalid form input → localized error next to the field, no request sent |
| AC-07 | Valid form → localized success message, message stored in DB |
| AC-08 | Server unavailable → localized error, text stays in the form |
| AC-09 | Tab from the top: "Skip to content" first, all controls reachable with visible focus |
| AC-10 | With reduced motion, decorative animations do not play |
| AC-11 | Privacy page reachable from every page in the current language |
| AC-12 | E-mail not in HTML source until "Show e-mail" is pressed |
| AC-13 | `/ru/unknown-page` shows a Russian 404 page with links |

## Release checklist

1. `npm run typecheck` — no errors (type checking is a release step, not part of `build`; review R-14).
2. `npm run build`
3. `cd dist && zip -r ../site-release.zip . && cd ..` and check the list: `unzip -l site-release.zip | grep -E "htaccess|assets/index"`.
4. InfinityFree File Manager → `htdocs` → **Upload & Unzip** (never drag folders — see deployment defect DEF-07). `htdocs/api/config.php` must stay untouched.
5. Open `/assets/index-*.js` directly (must be JavaScript, not HTML), then every language, a deep link with F5 and the contact form.

## Definition of done for a change

Builds with `npm run build`, no console errors, all four locale files have the same keys, checked on a 375 px and a 1440 px screen, acceptance criteria above still pass.
