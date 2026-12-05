# AI exchange 04 — Deployment defect: blank page on the live site (debugging)

- Date: 2026-12-05 21:23 – 21:35 (Asia/Almaty)
- Tool / model: Claude (claude.ai agent workspace) — Claude Opus 5.5
- Environment: InfinityFree, https://24b031107.freedev.app

## Symptom (student)

> А вот сайт... не работает  — ("But the site... doesn't work")

The deployed site showed an empty white page; the URL stayed at `/` (no redirect to `/ru/` or `/en/`), so the JavaScript application never started. Evidence: `docs/screenshots/deploy/06-defect-white-page.png`.

## Investigation

| Step | Action | Result |
|---|---|---|
| 1 | **First hypothesis (AI):** InfinityFree's anti-bot JavaScript challenge is blocked by our strict `Content-Security-Policy` header (`script-src 'self'`). Suggested: view source + console, and temporarily comment out the CSP line in `htdocs/.htaccess`. | Commenting out CSP **did not help** → hypothesis rejected. |
| 2 | View source (Ctrl+U) | Correct `index.html` from our build was delivered (`07-defect-view-source.png`). |
| 3 | Browser console | `index-Crkl9iCs.css` and `index-DIm73ec8.js` blocked: **MIME type "text/html"** with `X-Content-Type-Options: nosniff` (`08-defect-console-mime.png`). The CSP message came from "sandbox eval code" (a browser extension), not from the site. |
| 4 | Reasoning | A request for a JS/CSS file answered with HTML means the file does not exist and the SPA rewrite rule (`unknown path → index.html`) answered instead. |
| 5 | Student checked `htdocs/assets/` in the File Manager | Only `.woff/.woff2` fonts were there — **no `.js` and no `.css`**. The drag-and-drop upload of the folder was incomplete. |

## Root cause

Incomplete manual upload through the web File Manager: the `assets/` folder was created and the fonts were copied, but the JavaScript and CSS bundles were not. The SPA fallback in `.htaccess` turned the missing files into HTML responses, which `nosniff` correctly refused to execute.

## Fix

Deploy as a single archive instead of dragging folders:

```bash
npm run build
cd dist && zip -r ../site-release.zip . && cd ..
unzip -l site-release.zip | grep -E "htaccess|assets/index"   # verify contents before upload
```

File Manager → **Upload & Unzip** → `htdocs` (overwrite). `htdocs/api/config.php` is not in the archive and was preserved. `site-release.zip` was added to `.gitignore`.

Result: the live site works in all languages (`09-live-en-home.png`, `10-live-ru-home.png`). The CSP header stayed enabled — it was never the cause.

## Lessons (for the reflection)

- "Works locally" is not "works deployed": the defect existed only in the hosting environment.
- The first AI hypothesis was plausible but wrong; the decisive evidence was the console message, verified by the student in the File Manager.
- An upload must be verified (file list / checksum of the archive), not assumed.
- Possible improvement: a release checklist step "open `/assets/index-*.js` directly after upload".

## Student's evaluation

_To be filled in by the student._
