# T6. Testing, Security and Quality

Document version: 1.0 — 2026-12-05

---

## 1. Test strategy

| Level | What | How | Where |
|---|---|---|---|
| Automated end-to-end | Navigation, language switching, responsiveness, keyboard, forms, links, reduced motion | Playwright + headless Chrome, script `docs/tests/e2e_suite.py` (18 test cases, results in `e2e-results.json`) | Production build served locally with an SPA fallback |
| Automated API | Validation, security controls, rate limit, error handling of `contact.php` | `curl` against PHP 8.3 built-in server with SQLite (`docs/tests/api-test-log.md`, 13 checks) | Local |
| Automated audit | Performance, accessibility, best practices, SEO | Google PageSpeed Insights (Lighthouse 13.6) | **Deployed site** |
| Manual deployed-site checks | HTTPS, assets, deep links, form → database, config protection, mobile | Student in Firefox (Linux) and on an iPhone | **Deployed site** |
| Manual user test | Usability with a person who did not build the site | Link sent to a peer, feedback collected | **Deployed site** |
| Translation review | Kazakh / French texts | Self-review by the student; key-set comparison script | Local |

---

## 2. Test cases and results

### 2.1 Automated end-to-end tests (local production build, 2026-12-05 22:4x)

| ID | Test | Result | Detail |
|---|---|---|---|
| T-01 | Navigation: 6 nav links × 7 pages reach the right page, `aria-current` set | PASS | 42 / 42 |
| T-02 | Language switching: 7 pages × 12 language pairs keep the page and set `<html lang>` | PASS | 84 / 84 |
| T-03 | Localized `<title>` and meta description on 28 page/language combinations | PASS | 27 distinct titles (fr and en "Contact" are the same word) |
| T-04 | Kazakh-specific letters rendered as text (UTF-8) | PASS | і ғ қ ң ү ұ ә ө present |
| T-05 | Every internal link on every page resolves (no 404) | PASS | 31 links |
| T-06 | External links open in a new tab with `rel="noopener noreferrer"` | PASS | 6 links |
| T-07 | Deep link `/kk/projects` loads directly | PASS | |
| T-08 | Unknown URL shows a localized 404 with links | PASS | |
| T-09 | No console errors while visiting all pages | PASS | |
| T-10 | No horizontal scroll at 360, 768, 1366, 1920 px (kk + fr, 7 pages) | PASS | 56 checks |
| T-11 | Keyboard: first Tab = skip link, visible focus on every link/button | PASS | 40 tab stops |
| T-12 | ARIA tabs: arrow keys move between portfolio tabs | PASS | |
| T-13 | Mobile menu (375 px): 6 pages + 4 languages, Escape closes and returns focus, language change keeps page | PASS | |
| T-14 | Reduced motion: final state without animation | PASS | |
| T-15 | Form validation messages in all 4 languages, no request sent | PASS | |
| T-16 | E-mail absent from HTML until "Show e-mail" | PASS | |
| T-17 | Footer privacy link opens the statement in the current language (4 languages) | PASS | first run failed because of a **test-script defect** (it counted the language-switch links); script corrected, then passed |
| T-18 | Decorative SVG/canvas are `aria-hidden`; no image without alt text | PASS | |

### 2.2 API tests (local) — see `docs/tests/api-test-log.md`

A-01 … A-13: method/content-type/origin checks, malformed JSON, empty and invalid fields, honeypot, rate limit (4th message → 429), body > 8 KB, SQL-injection text stored literally, missing config → 503, end-to-end submission in Kazakh. **13 / 13 PASS.**

### 2.3 Deployed-site tests (https://24b031107.freedev.app)

| ID | Test | Result | Evidence |
|---|---|---|---|
| D-01 | Site opens over HTTPS, certificate valid | PASS | `screenshots/deploy/11-live-https-secure.png` |
| D-02 | Home page renders in EN and RU after deployment | PASS (after fix of DEF-05) | `deploy/09-live-en-home.png`, `10-live-ru-home.png` |
| D-03 | `/api/config.php` is not downloadable | PASS — 403 Forbidden | `deploy/12-live-config-php-403.png` |
| D-04 | Empty form → localized errors (RU) | PASS | `deploy/13-live-form-validation-ru.png` |
| D-05 | Valid form → success message, row in MySQL with `lang`, IP hash, UTC time | PASS | `deploy/14-live-form-success-ru.png`, `15-live-db-row.png` (e-mail blurred) |
| D-06 | Mobile (iPhone): layout, header, CTA buttons | PASS | `deploy/16-live-mobile-home-en.png` |
| D-07 | Reload (F5) on deep link `/kk/projects` | PASS — observed by the student, no separate screenshot | — |
| D-08 | PageSpeed Insights, mobile | Performance **97**, Accessibility **100**, Best Practices **92**, SEO **91** | `tests/pagespeed-mobile.png` |
| D-09 | PageSpeed Insights, desktop | Performance **100**, Accessibility **100**, Best Practices **92**, SEO **91** | `tests/pagespeed-desktop.png` |
| D-10 | Production build size | JS 108.9 KB gzip, CSS 15 KB gzip (budget 250 KB) | `deploy/03-npm-build-output.png` |
| D-11 | Kazakh letters on the deployed site (`/kk/education`) | PASS — ә ғ қ ң ө ұ ү і rendered with the self-hosted fonts | `deploy/18-live-kk-education.png` |
| D-12 | `/robots.txt` served as text after the review fixes | PASS | `deploy/19-live-robots-txt.png` |
| D-13 | `/en/constructor` (review R-03) shows the 404 page instead of a blank screen | PASS | `deploy/20-live-constructor-404.png` |
| D-14 | PageSpeed after the review release, mobile | **100 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO) | `tests/pagespeed-mobile-after-review.png` |
| D-15 | PageSpeed after the review release, desktop | **100 / 100 / 100 / 100** | `tests/pagespeed-desktop-after-review.png` |
| D-16 | `npm run typecheck` on the student's machine (TypeScript strict) | PASS — no errors | `tests/typecheck-clean.png` |

### 2.4 Manual user test

- **Participant:** a peer (not involved in development), name withheld; on 2026-12-05 22:26–22:28.
- **Task given:** "check if the website is good" via the public link.
- **Feedback (Telegram, `screenshots/tests/manual-test-feedback.png`):** liked the modern and clean design; discovered the number of projects; no problems reported.
- **Limitation:** the participant explored freely instead of following the full scripted scenario (language switch, portfolio tabs, form errors), so those paths were covered by the automated and deployed-site tests instead.

### 2.5 Browser / device coverage

| Browser | Platform | Source |
|---|---|---|
| Firefox | Fedora Linux, desktop | Student (all local and deployed checks) |
| Chrome (headless) | Linux | Automated tests; Lighthouse HeadlessChromium 157 |
| Mobile browser (WebKit) | iPhone (iOS) | Student, deployed site |
| Edge, Android Chrome | — | **Not tested** (known limitation) |

---

## 3. Requirements traceability

| AC | Requirement / story | Tests | Result |
|---|---|---|---|
| AC-01 | FR-01, FR-02, US-01 — switching keeps page, `<html lang>` | T-02, T-04, T-13 | PASS |
| AC-02 | FR-03, US-01 — saved language on `/` | automated check in exchange 01 (`docs/ai/01-first-output.md`) | PASS |
| AC-03 | FR-05, US-02 — education content | T-05, manual review of `/xx/education` in 4 languages | PASS |
| AC-04 | FR-06, US-03 — project cards, safe external links | T-06, D-02 | PASS |
| AC-05 | NFR-01, US-04 — mobile menu, no horizontal scroll | T-10, T-13, D-06 | PASS |
| AC-06 | FR-09, US-05 — client validation, no request | T-15, A-05, A-06, D-04 | PASS |
| AC-07 | FR-09, US-05 — success + stored | A-08, A-13, D-05 | PASS |
| AC-08 | NFR-10, US-05 — server unavailable | exchange 01 check (`01-first-output.md`), A-12 | PASS |
| AC-09 | NFR-02, US-06 — skip link, focus | T-11, T-12 | PASS |
| AC-10 | NFR-02, US-06 — reduced motion | T-14 | PASS |
| AC-11 | FR-11, US-07 — privacy statement | T-17 | PASS |
| AC-12 | FR-10, US-08 — protected e-mail | T-16 | PASS |
| AC-13 | FR-12, US-09 — localized 404 | T-08 | PASS |

| NFR | Evidence | Result |
|---|---|---|
| NFR-01 Responsiveness | T-10, D-06 | PASS |
| NFR-02 Accessibility | T-11, T-12, T-14, T-18, Lighthouse Accessibility 100 | PASS |
| NFR-03 Performance | Lighthouse 97 → 100 (mobile), 100 (desktop), D-10 | PASS |
| NFR-04 Privacy | content review (§2 of the privacy document), T-16, IP stored as hash (D-05) | PASS |
| NFR-05 Security | A-01 … A-12, D-01, D-03 | PASS |
| NFR-06 Usability | T-01, T-13, manual user test | PASS |
| NFR-07 Maintainability | locale key-set check (4 files identical), README, AGENTS.md | PASS |
| NFR-08 Internationalization | T-02, T-03, T-04, D-11 | PASS |
| NFR-09 Compatibility | §2.5 | PARTIAL (Edge / Android not tested) |
| NFR-10 Dependability | A-12, AC-08, source backed up on GitHub | PASS |

---

## 4. Defect log

| ID | Found by | Where | Defect | Root cause | Fix | Status |
|---|---|---|---|---|---|---|
| DEF-01 | AI (during generation) | Home | Golden-spiral arcs drawn only half-way | `vector-effect: non-scaling-stroke` breaks `pathLength`-based dash animation | Removed `vector-effect` from animated paths | Fixed |
| DEF-02 | AI (during generation) | Mobile menu | Menu did not cover the page | Header `backdrop-filter` creates a containing block for `position: fixed` | Render menu with `createPortal` into `<body>` | Fixed |
| DEF-03 | Student (local run) | `/kk`, `/fr` | English text shown | Placeholders by design of Iteration 1 | Full kk/fr translations | Fixed |
| DEF-04 | Student (local run) | Plans | Marker "next" off the curve | Hard-coded coordinates | Positions from `getPointAtLength()` | Fixed |
| DEF-05 | Student (local run) | Education plot | Axis label cut (ru/fr) | Label on the viewBox edge | Larger viewBox, `overflow: visible` | Fixed |
| DEF-06 | AI (student's screenshot) | Home, kk | Word too long for smallest tile | Fixed 67 px square | Icon on desktop, text for screen readers/mobile | Fixed |
| DEF-07 | Student (deployed site) | Production | Blank white page | Incomplete File-Manager upload: no JS/CSS in `assets/`; SPA rewrite returned HTML (`text/html` + `nosniff`) | Deploy as one archive via "Upload & Unzip", verify file list | Fixed |
| DEF-08 | Test run | Test script T-17 | False failure | Selector also matched footer language links | Test corrected | Fixed (test defect) |

---

## 5. Security and dependability review

| Area | Implementation | Verified by |
|---|---|---|
| HTTPS | Free subdomain covered by InfinityFree's certificate; `.htaccess` redirects HTTP → HTTPS | D-01 |
| Input validation | Client-side for feedback, **server-side authoritative** (same rules), length limits, e-mail format | A-05, A-06, T-15 |
| Injection | PDO prepared statements, emulation off; messages never rendered on a public page | A-11 |
| Spam / abuse | Honeypot field, rate limit 3 per 10 min per HMAC-SHA256 IP hash, 8 KB body limit, origin check | A-04, A-07, A-09, A-10 |
| Secrets | DB password only in `htdocs/api/config.php` on the server; `config.php` in `.gitignore`; HTTP access denied by `api/.htaccess` | D-03, repository contents |
| Headers | CSP (`script-src 'self'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` | `.htaccess`; `nosniff` visibly blocked wrong MIME types in DEF-07 |
| Authentication | Not implemented (out of scope, D-04 in design) — nothing private is published | — |
| Graceful failure | API errors return codes only, details go to the server log; the UI keeps the user's text and shows a localized message | A-12, AC-08 |
| Backup | Source in GitHub (17+ commits) and on the student's laptop; database contains only contact messages | GitHub |

---

## 6. Regression after the agentic review (2026-12-05 ~23:00)

The fixes from `05-agentic-review.md` were followed by a full regression: T-01 … T-18 pass, the 16 acceptance checks from exchange 01 pass, 15 targeted checks for the review fixes pass, and the PHP endpoint was re-tested (array field → 400, renamed honeypot, placeholder salt → 503). New defects found by the reviewer and fixed: DEF-09 (prototype-key URLs crashed the app, R-03), DEF-10 (light-theme contrast 2.9:1, R-02), DEF-11 (theme toggles out of sync on mobile, R-07), DEF-12 (`/robots.txt` served as HTML, R-04).

## 7. Known limitations

- Edge and Android Chrome were not tested.
- The manual user test was an unscripted exploration by one participant.
- The Kazakh translation was produced with AI assistance and reviewed by the student (Kazakh A2); no native-speaker review.
- Titles and `lang` are set by JavaScript at runtime; crawlers that do not execute JavaScript see the default English metadata (design decision D-01).
- After the review release all four PageSpeed categories are 100 on mobile and desktop; the individual audit behind the earlier Best Practices 92 was not isolated, because several fixes (R-04, R-05, R-11) shipped together.
