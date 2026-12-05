# T7. Agentic Code Review — findings, verification and decisions

Document version: 1.0 — 2026-12-05

- **Reviewer:** an independent AI agent (Claude Opus 5.5 sub-agent) started with a fresh context. It did not see the development conversation and had read-only access to the repository copy.
- **Exact prompt:** `docs/ai/05-agentic-review-prompt.md` · **Complete response:** `docs/ai/05-agentic-review-response.md`
- **Scope:** requirements/acceptance criteria, security, accessibility (WCAG 2.1 AA), maintainability, SEO/best practices.
- **Rule followed:** no finding was applied without reproducing it first. Each decision below states the evidence.

## Summary

| Decision | Count | Findings |
|---|---|---|
| Accepted (applied as suggested) | 9 | R-02, R-03, R-04, R-06, R-07, R-09, R-10, R-11, R-15 |
| Corrected (problem accepted, suggested fix changed) | 4 | R-05, R-08, R-12, R-14 |
| Partially accepted | 1 | R-13 |
| Rejected | 1 | R-01 |

## Decisions

| ID | Severity | Finding (short) | Verification by the student/assistant | Decision | What was done |
|---|---|---|---|---|---|
| R-01 | High | "No `.gitignore` and no `LICENSE` → `config.php` could be committed" | The reviewer inspected the assistant's working copy, which was created before the repository files were merged. The real GitHub repository (`docs/screenshots/deploy/17-github-repo-pushed.png`) contains `.gitignore` (GitHub Node template + `config.php` + `site-release.zip` added in commits "feat(api)…" and "chore: ignore release archive") and `LICENSE` (MIT, initial commit). `config.php` is also protected on the server: `/api/config.php` returns 403 (`deploy/12-live-config-php-403.png`). | **Rejected** (false positive caused by reviewing an incomplete copy) | Nothing to change. Lesson recorded: give a reviewer the real repository, not a copy. Moving `config.php` outside `htdocs` was also not adopted: on InfinityFree only `htdocs` is reliably writable from the File Manager, and the `.htaccess` deny rule was verified live. |
| R-02 | High | Light theme: `--bg` on gold = 2.9:1 (needs 4.5:1) for current-language pill and skip link | Recomputed: 2.90:1 (fail). With `#0b1020` on `#b8862b`: 5.84:1. | **Accepted** | New token `--on-gold` in both themes, used by the language pill, skip link, solid buttons and selected tab. Automated check: pill text colour `rgb(11,16,32)` in light theme. |
| R-03 | High | `/en/constructor`, `/en/toString`, `/constructor` crash the app (prototype keys) | Reproduced in headless Chrome: empty `#root`, React error #130 (blank screen). | **Accepted** | `slugToPage()` uses an own-property check; `SLUGS` typed as `Record<Slug, PageId>`. All four URLs now show the localized 404, no page errors. |
| R-04 | Medium | `/robots.txt` served as HTML (SEO 91), soft-404s, HTML for missing assets, no canonical/x-default, hreflang on 404 | Reproduced: `/robots.txt` returned `<!DOCTYPE html>…`. The same rule caused the misleading MIME error in deployment defect DEF-07. | **Accepted** | Added `public/robots.txt`, `public/sitemap.xml` (28 URLs with hreflang alternates), excluded static file extensions from the SPA fallback, canonical + x-default links, `noindex` and no hreflang on the 404 page. |
| R-05 | Medium (uncertain) | CSP `font-src 'self'` may block fonts that Vite inlines as `data:` (possible cause of Best Practices 92) | Could not be confirmed in the assistant's sandbox (fonts are not bundled there). The reviewer itself marked it as uncertain. | **Corrected** | Instead of widening the CSP (`data:` in `font-src`), font files are never inlined (`assetsInlineLimit` returns `false` for `.woff/.woff2`). This is harmless if the hypothesis is wrong. The real Best-Practices audit names are re-checked in PageSpeed after redeployment. |
| R-06 | Medium | PHP casts arrays to the string "Array"; `display_errors` not disabled | Reproduced with PHP CLI: `{"name":["ab","cd"]}` was accepted as "Array". | **Accepted** | `ini_set('display_errors','0')`; non-string fields → 400 `bad_request`; config must be an array and the salt must not be the `CHANGE_ME` placeholder (→ 503). Re-tested: array → 400, placeholder salt → 503. |
| R-07 | Medium | Header and menu theme toggles get out of sync on mobile; `theme-color` stays dark after reload | Reproduced at 375 px: after switching in the menu, the header button still said "Switch to light theme". | **Accepted** | Toggle reads the theme from the DOM and listens to `themechange`; `theme-init.js` sets `theme-color` on load. Re-test passed. |
| R-08 | Medium | Official English course titles on kk/ru/fr pages lack `lang="en"`; English phrases in `src/data` | Confirmed both. **But the suggested fix** `lang={lang === 'en' ? undefined : 'en'}` for every subject name **would be wrong**: some names are translated (e.g. "История Казахстана", "Производственная практика") and would then be announced as English. | **Corrected** | A script compared the four locale files and found the 22 titles that are identical in every language; only those get `officialEn: true` and `lang="en"`. Translated titles get no `lang`. "Data structures (BST)" and "3D visualization" moved to the locale files in all four languages. |
| R-09 | Medium | Language links fail "label in name"; duplicate landmark names | Confirmed: visible "KK" vs accessible name "Қазақша"; two "Main navigation" and two "Language" landmarks. | **Accepted** | Accessible name "KK — Қазақша"; hero tiles named "Sections"; footer switcher "Language (footer)" (translated). Landmark names now unique. |
| R-10 | Medium | `aria-pressed` on the skills legend follows hover/focus | Reproduced: focusing a legend button set `aria-pressed="true"`. | **Accepted** | Separate `hovered` (visual) and `pinned` (click, the only state in `aria-pressed`). Focus → `false`, Enter → `true`. |
| R-11 | Medium | `theme-init.js`/`favicon.svg` cached `immutable` for a year; no HSTS | Confirmed in `.htaccess`. | **Accepted** | Long cache only in `assets/.htaccess` (hashed files); non-hashed files `no-cache`; `Strict-Transport-Security` added. Dropping `'unsafe-inline'` from `style-src` was postponed: it needs the `<noscript>` inline style moved into CSS and a re-test of every animated page on the live host; low risk, recorded as a future improvement. |
| R-12 | Low | Client and server validation differ (UTF-16 vs code points, e-mail rules, focus after 422, unknown codes) | Confirmed the length difference with an emoji name. | **Corrected** | Client now counts code points like `mb_strlen`; after a 422 focus moves to the first invalid field; unknown codes fall back to the generic server message. The e-mail regex was **kept**: the server remains authoritative, and any address it rejects returns `email_invalid`, which is already translated. |
| R-13 | Low (uncertain) | Autofill might fill the honeypot → real message silently discarded | Not reproducible in Firefox/Chrome; the reviewer marked it as uncertain. | **Partially accepted** | Field renamed to `hp_company` with password-manager ignore attributes (cheap, no downside). Storing honeypot hits with a spam flag was rejected: it would store bot data, against the privacy goal of storing only what is needed to reply. |
| R-14 | Low | Dead code, loose types, no type check in build, docs mismatches | Confirmed each item. | **Corrected** | Removed `useReducedMotion`, `SITE.owner`, `SITE.url`; narrowed `LABEL_POS` and `course` types; fixed the privacy document (own icons, Noto Serif) and the design document (960 px breakpoint). **Not adopted:** adding `tsc` to `npm run build` — a type error would block an urgent hot-fix on deadline day; instead `npm run typecheck` is a mandatory release step in `AGENTS.md`. Typed translation keys are left as a future improvement. |
| R-15 | Low | Canvas animation restarts off-screen after tab switch | Confirmed by reading the code path. | **Accepted** | `inView` flag from IntersectionObserver; animation starts only when visible and the tab is active. |

## Regression after the fixes

- 18/18 end-to-end tests (`docs/tests/e2e_suite.py`) and the 16 acceptance checks of exchange 01 pass again.
- 15 additional targeted checks for the review fixes pass (prototype URLs → 404, canonical/hreflang/x-default, `noindex` on 404, light-theme pill colour, theme-color, toggle sync, unique landmark names, label in name, `aria-pressed`, `lang="en"` only on official English titles).
- PHP re-test: array field → 400, honeypot `hp_company` → 201 without storing, valid → 201, placeholder salt → 503.
- On the student's machine `npm run typecheck` (TypeScript strict) reported no errors (`screenshots/tests/typecheck-clean.png`).
- Deployed again: `/robots.txt` is plain text, `/en/constructor` shows the 404 page, and PageSpeed rose from 97/100/92/91 (mobile) and 100/100/92/91 (desktop) to **100/100/100/100 on both**. SEO 91 → 100 confirms R-04. Best Practices 92 → 100 happened in the same release as R-05 and R-11, so the single responsible audit was not isolated.
