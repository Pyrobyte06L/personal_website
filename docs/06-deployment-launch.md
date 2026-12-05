# T8. Deployment and Launch

Document version: 1.0 — 2026-12-05

## 1. Release record

| Item | Value |
|---|---|
| Public URL | **https://24b031107.freedev.app** |
| Hosting | InfinityFree free plan, account `if0_43620703`, free subdomain `24b031107.freedev.app`, document root `htdocs/` |
| HTTPS | Covered by InfinityFree's system-wide certificate for free subdomains; HTTP → HTTPS redirect and HSTS in `.htaccess` |
| Database | MySQL `if0_43620703_portfolio` on `sql209.infinityfree.com`, table `messages` (`server/schema.sql`) |
| Repository | https://github.com/Pyrobyte06L/personal_website |
| Release tag | `v1.0.0` |
| Final commit | `{{FINAL_COMMIT}}` |
| First deployment | 2026-12-05 21:15 (Asia/Almaty) — blank page, defect DEF-07 |
| Working launch | 2026-12-05 21:34 (Asia/Almaty) |
| Release after agentic review | 2026-12-05 ~22:50 (Asia/Almaty) |

## 2. Deployment procedure (as used)

1. `npm run typecheck` → `npm run build` (Vite 7.3.8; JS 108.9 KB gzip, CSS 15 KB gzip).
2. `cd dist && zip -r ../site-release.zip . && cd ..`; verify that the archive contains `.htaccess`, `api/.htaccess`, `assets/index-*.js` and `assets/index-*.css`.
3. InfinityFree File Manager → `htdocs` → **Upload & Unzip** (overwrite).
4. First release only: create the database, run `server/schema.sql` in phpMyAdmin, create `htdocs/api/config.php` from `server/config.example.php` on the server (the password never leaves the server).
5. Post-deployment checks: `/assets/index-*.js` returns JavaScript, every language, deep link with F5, `/api/config.php` → 403, form → row in phpMyAdmin, PageSpeed.

## 3. Launch evidence

| Evidence | File |
|---|---|
| Database and table created | `screenshots/deploy/01-phpmyadmin-messages-table.png`, `02-infinityfree-mysql-database.png` |
| Production build | `deploy/03-npm-build-output.png` |
| Files on the server | `deploy/04-htdocs-uploaded.png`, `05-htdocs-api-folder.png` |
| Defect DEF-07 (blank page) and diagnosis | `deploy/06-defect-white-page.png`, `07-defect-view-source.png`, `08-defect-console-mime.png` |
| Live site EN / RU / KK | `deploy/09-live-en-home.png`, `10-live-ru-home.png`, `18-live-kk-education.png` |
| HTTPS | `deploy/11-live-https-secure.png` |
| Secret protection | `deploy/12-live-config-php-403.png` |
| Contact form (validation, success, database row) | `deploy/13-…`, `14-…`, `15-live-db-row.png` (e-mail blurred) |
| Mobile | `deploy/16-live-mobile-home-en.png` |
| Repository pushed | `deploy/17-github-repo-pushed.png` |
| After review: robots.txt, 404 for prototype URLs | `deploy/19-live-robots-txt.png`, `20-live-constructor-404.png` |
| PageSpeed before / after review | `tests/pagespeed-*.png` |

## 4. Hosting limitations

- **Anti-bot JavaScript challenge.** InfinityFree serves a cookie-setting challenge to clients without JavaScript, so the API can be used only from a browser (not from `curl` or Postman against the live site). API tests were therefore run locally (`docs/tests/api-test-log.md`) and confirmed in the browser on the live site.
- **No e-mail sending.** PHP `mail()` is restricted on the free plan. Messages are stored in MySQL and read in phpMyAdmin; there is no notification.
- **No Node.js, no SSH, no cron.** The site is built locally and uploaded as static files plus one PHP file; there is no automatic deployment from GitHub.
- **Manual upload is fragile.** Dragging folders into the web File Manager produced an incomplete upload (DEF-07); the archive method with a verified file list is mandatory.
- **DNS propagation.** New free subdomains may take up to 72 hours to be visible everywhere.
- **Resource limits.** CPU/entry-process limits of the free plan are not published; heavy traffic could suspend the account.
- **Client-side rendering.** Page titles and `lang` are set by JavaScript; crawlers that do not run JavaScript see the default English metadata (design decision D-01).
