# AI exchange 05 — Agentic code review: complete response (unchanged)

> Response of the independent review agent, 2026-12-05 ~22:46. Stored verbatim (HTML entities decoded).

---

# Code review: TSIS #01 personal website (`/home/claude/tsis01/site`)

I didn't modify any files. I ran `php -l` on the API (no syntax errors) and used small PHP, Node and Python checks to confirm the edge cases below: PHP casting, JS object prototype lookups, contrast ratios, and comparing the locale files. All four locale files have the same 285 keys and the same `{placeholders}`, so nothing is missing there.

---

### R-01 · High · Security / repository hygiene — there is no `.gitignore`, so the protection against leaking credentials does not exist
- **Where:** the project root (no `.gitignore`); `docs/01-requirements.md:65`; `public/api/contact.php:89`
- **Problem:** Risk R-07 says it is handled because "`config.php` excluded by `.gitignore`", but the repository has no `.gitignore`. `contact.php` loads `__DIR__ . '/config.php'`, which is `public/api/config.php` locally. `docs/tests/api-test-log.md` says a "test-only `config.php`" was used, so creating one locally is a real workflow. If that file exists, `git add .` would commit it, and Vite copies everything in `public/` into `dist/`. The secrets would end up in GitHub and in the deployed site. `node_modules/` and `dist/` are not excluded either. `LICENSE` is also missing, although `README.md:92` and `docs/03-design.md:69,181` refer to it.
- **Fix:** Add a `.gitignore` containing `node_modules/`, `dist/`, `public/api/config.php`, `**/config.php` and `!server/config.example.php`, plus `.env*`. Add the `LICENSE` file. For extra safety, have `contact.php` read the config from outside the web root, for example `dirname(__DIR__, 2) . '/config.php'`, if InfinityFree allows that.

### R-02 · High · Accessibility (WCAG 1.4.3) — two text elements fail contrast in the light theme
- **Where:** `src/styles/layout.css:119-122` (`.lang-switch a.is-current { background: var(--gold); color: var(--bg); }`), `src/styles/base.css:125-126` (`.skip-link`), and the tokens in `src/styles/tokens.css:28,33`
- **Problem:** In the light theme, `--bg` (#f6f2e9) on `--gold` (#b8862b) has a contrast ratio of **2.9:1**. Normal text needs 4.5:1. This affects the current-language indicator ("EN", "KK", …) and the "Skip to content" link, which AC-09 depends on. PageSpeed only tested the default dark theme, which is why it still scored 100. In dark mode the same pair is 8.8:1. The comment at the top of `tokens.css`, which says contrast is ≥ 4.5:1, is not true for the light theme.
- **Fix:** Use the same text colour as `.btn--solid` and `.tabs__tab[aria-selected]`: `color: #0b1020` on gold (5.84:1). Alternatively, add a `--on-gold` token per theme and use it in both rules.

### R-03 · High · Correctness (FR-12 / AC-13) — URLs such as `/en/constructor` crash the whole app
- **Where:** `src/router/routes.ts:7,25,27`; `src/App.tsx:42`
- **Problem:** `SLUGS` is a plain object literal, so it inherits keys from `Object.prototype`:
  ```ts
  isKnownPage: first in SLUGS          // "constructor" in SLUGS === true
  const page = rest.length === 0 ? SLUGS[second] : undefined;  // SLUGS["toString"] is a function
  return { ..., page: page ?? 'notFound' };
  ```
  For `/en/constructor`, `/en/toString` or `/en/__proto__`, `page` is a function or an object, not `undefined`. `PAGES[page]` then returns `undefined`, and React throws "Element type is invalid". There is no error boundary, so the visitor sees a blank screen instead of the localized 404 page. `/constructor` redirects to `/en/constructor` and crashes the same way. I confirmed the lookups in Node: `"constructor" in S → true`, `typeof S.toString → 'function'`.
- **Fix:** Use `Object.hasOwn(SLUGS, x)`, or `new Map`, or `Object.create(null)`. Type `SLUGS` as `Record<Slug, PageId>` instead of `Record<string, PageId>`, and add a top-level error boundary that renders `NotFound`.

### R-04 · Medium · SEO (very likely the reason for the 91) — robots.txt is served as HTML, and unknown URLs return 200
- **Where:** `public/.htaccess:15-20`; no `public/robots.txt` or `public/sitemap.xml`; `src/components/Layout.tsx:36-44`
- **Problem:** Because there is no robots.txt file, the SPA fallback answers `/robots.txt` with `index.html`. Lighthouse's "robots.txt is not valid" audit fails, and losing that one audit is about 9 points (≈10/11), which matches the score of 91. The same rewrite has two more effects:
  - Every unknown URL returns HTTP 200 with an indexable page, so search engines see "soft 404s".
  - A stale hashed chunk such as `/assets/index-OLD.js` gets HTML back. Because of `nosniff`, the browser reports a MIME error instead of a real 404.

  Also, `Layout` adds hreflang alternates even on 404 pages, there is no `x-default`, and there is no canonical link.
- **Fix:** Add `public/robots.txt` (`User-agent: *`, `Allow: /`, `Sitemap: https://24b031107.freedev.app/sitemap.xml`) and a `sitemap.xml` listing the 7 pages × 4 languages. Add `RewriteCond %{REQUEST_URI} !\.(js|css|woff2?|svg|png|ico|txt|xml|map)$` before the fallback rule. On the `notFound` page, add `<meta name="robots" content="noindex">` and skip the hreflang links. Add `hreflang="x-default"` pointing to `/en/…`, and a self-referencing `rel=canonical`.

### R-05 · Medium · Best practices / CSP — **uncertain**: the CSP may block self-hosted fonts that Vite inlines (possible reason for the 92)
- **Where:** `public/.htaccess:28` (`font-src 'self'`); `vite.config.ts` (no `assetsInlineLimit` setting); `src/fonts.ts`
- **Problem:** By default, Vite inlines any asset smaller than 4 KB as a `data:` URL, and that includes `url()` references inside imported CSS. Some Fontsource subset files (greek-ext, vietnamese and similar, for Inter, Noto Serif and JetBrains Mono) can be that small. If they get inlined, `font-src 'self'` blocks them. A font only loads when its unicode-range is used, and the home page uses symbols like `φ ≈`, `θ` and `→`. Each block would log a console error plus an Issues-panel entry. Those are two 1-point Best Practices audits, and losing both gives 23/25 ≈ 92. **Why I'm unsure:** I couldn't build the project (no `node_modules`) or open the PageSpeed report. Another possible cause is InfinityFree's anti-bot challenge page interfering with the HTTP→HTTPS redirect audit.
- **Fix:** First check the build output with `grep -l "data:font" dist/assets/*.css` and read the failing audit names in the PageSpeed report. If fonts are inlined, set `build.assetsInlineLimit: (f) => /\.woff2?$/.test(f) ? false : undefined`. That is better than adding `data:` to `font-src`.

### R-06 · Medium · Security (PHP) — non-string JSON values are cast to strings, and error display is never turned off
- **Where:** `public/api/contact.php:56,61-63` (and lines 14-18, where nothing calls `ini_set('display_errors', …)`)
- **Problem:**
  ```php
  $name = trim((string)($data['name'] ?? ''));
  ```
  If the request sends `{"name":["ab","cd"]}`, PHP raises an "Array to string conversion" warning and stores the literal name `"Array"`, which passes validation. I confirmed this with PHP CLI. If `display_errors` is on, the warning and the absolute server path get written into the JSON response. That breaks the JSON and reveals the hosting directory layout. **Uncertain part:** I don't know InfinityFree's default `display_errors` setting. Its control panel lets you switch it, so the code shouldn't rely on the default.
- **Fix:** Add `ini_set('display_errors', '0');` at the top of the file. Reject non-string fields with a 422 (`if (!is_string($data['name'] ?? '')) …`). Also check that `$config` is an array and that `ip_salt` is not the `CHANGE_ME…` placeholder.

### R-07 · Medium · Correctness (FR-13) — the two theme buttons get out of sync on mobile
- **Where:** `src/components/ThemeToggle.tsx:15-24`; `src/components/Header.tsx:85,112`; `src/styles/layout.css:206-215`
- **Problem:** Each `ThemeToggle` keeps its own `useState`. On mobile, the header toggle stays visible (only the compact language switcher is hidden at ≤560 px) while the menu shows a second toggle. If you switch to light in the menu, the header button still shows the "switch to light" icon and label. Clicking it then calculates `next = 'light'` from its stale state, so nothing changes and a second click is needed. The `themechange` event is dispatched, but only `NeuralBackground` listens to it.
- **Fix:** Read the theme from the DOM when toggling (`const next = currentTheme() === 'dark' ? 'light' : 'dark'`), or keep the theme in a small context or `useSyncExternalStore` that subscribes to `themechange`. Also set `theme-color` in `public/theme-init.js`, because it currently stays dark after a reload in the light theme.

### R-08 · Medium · Accessibility (WCAG 3.1.2) / i18n (FR-01) — English text on kk, ru and fr pages has no `lang` attribute, and some data strings are not translated
- **Where:** `src/pages/Education.tsx:17,93`; `src/pages/Projects.tsx:40,79`; `src/data/projects.ts:68`; the locale files (`subjects.*.name`, `projects.items.*.title`)
- **Problem:** Keeping course names in English (for example "Calculus 1" and "Web Development") is a deliberate choice, recorded in `docs/ai/02-defect-fix-translations.md:27`. However, they are rendered inside `<html lang="kk|ru">` with no `lang="en"`, so screen readers read them with a Russian or Kazakh voice. That fails "Language of Parts" (AA). Separately, `INTERNSHIP.stack: ['C++', 'Data structures (BST)', '3D visualization']` contains English phrases inside a `src/data` file. That breaks AGENTS.md rule 4, and these phrases appear untranslated in every language.
- **Fix:** Render the subject name with `lang={lang === 'en' ? undefined : 'en'}`, for example by adding a `nameLang` flag. Move "Data structures (BST)" and "3D visualization" into the locale files under `projects.internship.stack`.

### R-09 · Medium · Accessibility — language links fail "label in name", and several navigation landmarks share the same name
- **Where:** `src/components/LanguageSwitcher.tsx:11,23,28`; `src/components/Footer.tsx:22`; `src/components/GoldenHero.tsx:79`; `src/components/Header.tsx:80`
- **Problem:**
  - **Label in name (WCAG 2.5.3):** the compact links show "KK", but their accessible name is `aria-label="Қазақша"`. A voice-control user who says "click KK" gets no match.
  - **Duplicate landmarks:** on a desktop home page there are four `<nav>` landmarks forming two pairs with identical names. "Main navigation" is used for both the header and the hero tiles, and "Language" for both the header and the footer switchers. Screen-reader users can't tell them apart in the landmarks list.
- **Fix:** Show the short code visually and give it a name like `aria-label="KK — Қазақша"`, or leave out `aria-label` and add visually hidden text. Name the hero tiles with something like `home.tilesLabel`. Turn the footer switcher into a plain `<ul>` without `<nav>`, or label it "Language (footer)".

### R-10 · Medium · Accessibility / correctness — `aria-pressed` on the skills legend reflects hover and focus, not the user's toggle
- **Where:** `src/components/EmbeddingPlot.tsx:57-62`
- **Problem:**
  ```tsx
  aria-pressed={active === c.id}
  onMouseEnter={() => setActive(c.id)} … onFocus={() => setActive(c.id)}
  onClick={() => setActive(active === c.id ? null : c.id)}
  ```
  Tabbing onto a button makes it "pressed" without any activation. Pressing Enter then un-presses it. For mouse users, hovering sets the active cluster and the click immediately clears it, so the toggle can never be turned on by clicking. Screen readers announce a state that doesn't match what the user did.
- **Fix:** Keep two separate states: `hovered` (from hover and focus, used only for visual highlighting) and `pinned` (from clicks, the only state reflected in `aria-pressed`). Highlight `pinned ?? hovered`.

### R-11 · Medium · Best practices / headers — non-hashed files are cached as `immutable` for a year, and HSTS is missing
- **Where:** `public/.htaccess:30-32`, `:23-28`
- **Problem:** `<FilesMatch "\.(js|css|woff2?|svg)$"> … max-age=31536000, immutable` also matches `/theme-init.js` and `/favicon.svg`. These come from `public/` and have no hash in their names. Any fix to `theme-init.js` won't reach returning visitors for up to a year. `Strict-Transport-Security` is also not set, although NFR-05 requires HTTPS only. The 301 redirect alone leaves the first request open to SSL stripping.
- **Fix:** Limit the long-lived cache to `/assets/`: either use an `.htaccess` inside `assets/`, or add an `env=` condition on `REQUEST_URI ^/assets/`. Give `theme-init.js` and `favicon.svg` `max-age=3600`. Add `Header always set Strict-Transport-Security "max-age=31536000"`. Optionally, move the `<noscript>` inline style into CSS and drop `'unsafe-inline'` from `style-src`. React's `style={}` props are applied through the CSSOM, which `style-src` doesn't restrict.

### R-12 · Low · Correctness — client and server validation rules differ
- **Where:** `src/components/ContactForm.tsx:9,18-22,74-77` and `public/api/contact.php:67-83`
- **Problem:** The comment says "Same rules as the server", but they aren't:
  - **E-mail:** the client regex accepts `ivan@почта.рф`, while PHP's `FILTER_VALIDATE_EMAIL` rejects it. In the other direction, PHP accepts `a@b.c` and the client rejects it.
  - **Length:** `.length` counts UTF-16 code units and `mb_strlen` counts code points. A 2-emoji name passes the 2-character minimum on the client but fails on the server (`mb_strlen("😀") === 1`, confirmed).
  - **Trimming:** JS `trim()` removes Unicode spaces such as NBSP, while PHP `trim()` does not.

  On a 422 from the server, focus isn't moved to the first invalid field, as it is for client-side errors. Unknown codes coming from the server are shown as raw keys like `contact.errors.xyz`.
- **Fix:** Count code points with `[...s].length`, align the e-mail rule with what PHP accepts, and reuse the focus-first-invalid logic after a 422. Filter `data.errors` down to known codes.

### R-13 · Low · Usability / data loss — **uncertain**: browser autofill could fill the honeypot, and real messages would be discarded with a fake success
- **Where:** `src/components/ContactForm.tsx:133-136`; `public/api/contact.php:55-58`
- **Problem:** The honeypot input is named `website` with `autoComplete="off"`. Some autofill and password-manager extensions ignore `autocomplete="off"` and fill URL-like fields. If that happens, the server returns `201 {ok:true}` and stores nothing. The visitor sees "message sent" and the owner never receives it. **Why I'm unsure:** I can't measure how often autofill does this. Chrome generally respects `off` for fields it doesn't recognize, but extensions vary.
- **Fix:** Use a name autofill doesn't recognize, such as `hp_field_7`, with `autoComplete="new-password"` or `"nope"`. Hide it with `display:none`. Alternatively, store honeypot hits with a `spam=1` flag instead of dropping them, so false positives can be found.

### R-14 · Low · Maintainability — dead code, loose types, no type-checking in the build, and docs that don't match the code
- **Where:**
  - `src/lib/motion.ts:10`: `useReducedMotion` is never used.
  - `src/data/site.ts:2,6`: `SITE.owner` and `SITE.url` are never used.
  - `src/components/JourneyPlot.tsx:28` (`Record<string, …>` instead of `Record<JourneyPoint['id'], …>`) and `src/data/projects.ts:24` (`course?: string` instead of a subject-id type).
  - `package.json:10`: `"build": "vite build"` has no `tsc`, and `README.md` calls `typecheck` "optional, not part of build".
  - `src/i18n/I18nProvider.tsx:21`: `t(key: string)` is untyped, so a mistyped key only shows up at runtime, as the raw key text.
  - `docs/02-content-privacy-ethics.md:25` credits Lucide/`lucide-react` for the icons, but they are hand-drawn (`Icons.tsx:1`). The same doc's font row omits Noto Serif.
  - `docs/03-design.md:77` says the mobile menu appears below 768 px, but the CSS breakpoint is 960 px.
- **Fix:**
  - Delete the unused exports and narrow the types.
  - Change the build script to `"build": "tsc --noEmit && vite build"`.
  - Generate a key-union type from `en.json` (for example `type Key = Paths<typeof en>`) and use it in `t`.
  - Correct the documentation.

### R-15 · Low · Performance — the canvas animation restarts when it is off-screen
- **Where:** `src/components/NeuralBackground.tsx:139-143,158,168-171`
- **Problem:** `onVisibility = () => (document.hidden ? stop() : start())`. When the tab becomes visible again, `start()` runs even if the IntersectionObserver had stopped the animation because the hero is scrolled out of view. After that, the O(n²) draw loop runs every frame even though nobody can see it. `reduced` is also read only once, so changing the OS "reduce motion" setting doesn't take effect until a reload.
- **Fix:** Track an `inView` flag from the IntersectionObserver and use `start()` only when `!document.hidden && inView`. Subscribe to `matchMedia(QUERY).change`, or use the existing but unused `useReducedMotion` hook, as an effect dependency.

---

## Overall assessment

The codebase is small, well-organized and clearly commented. The requirements are mostly met: the language switch keeps the current page, the four locales have identical key sets, the e-mail is hidden until clicked, and focus is handled on route changes and in the mobile menu. The contact API is sound overall, with prepared statements, a hashed IP for rate limiting, an origin check, size limits and error codes instead of messages. The most important fixes before submission are:
- the missing `.gitignore` (the documented secret-leak protection doesn't exist yet);
- the 2.9:1 contrast in the light theme, which PageSpeed missed because it only tested the dark theme;
- the crash from prototype-key URLs.

Adding `robots.txt` and a sitemap should bring SEO to about 100. For Best Practices, read the failing audit names in the PageSpeed report before assuming a cause; the inlined-font CSP block is my best guess.
