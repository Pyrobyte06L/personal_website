# Miroslav Sklyar — personal website

Personal website built for **TSIS #01 (Software Engineering, KBTU)** with a documented AI-assisted ("vibe-coding") workflow.

- **Live site:** https://24b031107.freedev.app
- **Languages:** Қазақша (`/kk`), Русский (`/ru`), English (`/en`), Français (`/fr`)
- **Hosting:** InfinityFree free plan (Apache + PHP 8.4 + MySQL), free subdomain, HTTPS

The visual identity is built around the **golden ratio**: the home page is a golden rectangle (1 : φ) tiled into Fibonacci squares, with an animated golden spiral and a neural-network background.

## Features

- 6 main pages (Home, Projects, Education, Activities, Plans, Contact) + Privacy + localized 404
- Language is part of the URL; switching language keeps the current page
- `<html lang>`, page titles and meta descriptions are localized
- Dark (default) and light themes, remembered in `localStorage`
- Animations (spiral drawing, scroll reveals, plotted timeline, gradient-descent plot, skill "embedding space") — all disabled with `prefers-reduced-motion`
- Accessible: skip link, landmarks, keyboard navigation with visible focus, ARIA tabs, focus-trapped mobile menu
- Contact form with client- and server-side validation, localized messages, honeypot and rate limit; messages stored in MySQL
- E-mail address is revealed only on click (not present in the HTML)

## Commands

Requires Node.js ≥ 20.19 (developed with Node 22) and npm.

```bash
npm install        # install dependencies
npm run dev        # development server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
npm run typecheck  # TypeScript check (optional, not part of build)
```

## Deployment (InfinityFree)

One-time database setup:
1. InfinityFree → MySQL Databases → create database `portfolio`.
2. phpMyAdmin → SQL → run `server/schema.sql`.

Every release:
1. `npm run build`
2. Upload **the contents** of `dist/` (including the hidden `.htaccess` files and the `api/` folder) into `htdocs/` via the InfinityFree File Manager or FTP.
3. First time only: create `htdocs/api/config.php` on the server from `server/config.example.php` and fill in the database values. **Never commit this file.**
4. Open https://24b031107.freedev.app and check every language and the contact form.

`public/.htaccess` forces HTTPS, rewrites unknown paths to `index.html` (so `/kk/projects` works after reload), sets UTF-8 and security headers.

## Project structure

```
index.html              entry HTML (lang/title updated at runtime)
public/                 copied as-is into dist/: .htaccess, theme-init.js, favicon.svg, api/contact.php
server/                 schema.sql and config template (not deployed)
src/
  main.tsx, App.tsx     bootstrap and page selection
  router/               minimal History-API router + route helpers
  i18n/                 language list, detection, I18nProvider (t / tl)
  locales/              kk.json, ru.json, en.json, fr.json — ALL human-readable text
  data/                 facts without text: links, projects, subjects, skills, timeline
  components/           layout, header, language switcher, hero, plots, form …
  pages/                one component per page
  styles/               tokens, base, layout, components, home, pages, motion
docs/                   requirements, privacy, design, diagrams, wireframes, AI log, tests
```

## Documentation

| File | Content |
|---|---|
| `docs/01-requirements.md` | Audience, scope, FR/NFR, user stories, acceptance criteria, backlog, iterations |
| `docs/02-content-privacy-ethics.md` | Content inventory, public/private classification, risk assessment |
| `docs/03-design.md` | Sitemap, wireframes, architecture, language switching, storage, design decisions |
| `docs/diagrams/*.mmd` | Mermaid sources: sitemap, sequence diagrams, component diagram |
| `docs/ai/` | AI prompts and outputs used in development |

## Dependencies and licenses

| Package | Purpose | License |
|---|---|---|
| react, react-dom | UI library | MIT |
| vite | Dev server and build tool | MIT |
| typescript | Type checking | Apache-2.0 |
| @types/react, @types/react-dom | Type definitions | MIT |
| @fontsource/inter | Inter font (self-hosted) | SIL OFL 1.1 |
| @fontsource/noto-serif | Noto Serif font (self-hosted) | SIL OFL 1.1 |
| @fontsource/jetbrains-mono | JetBrains Mono font (self-hosted) | SIL OFL 1.1 |

Icons, router, translations, animations and illustrations are original code in this repository.

## License

Code: MIT (see `LICENSE`). Personal texts on the site describe the author and may not be reused as someone else's biography.
