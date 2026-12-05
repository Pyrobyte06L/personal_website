# AI exchange 01 — Initial implementation prompt (Iteration 1)

- Date/time: 2026-12-05 19:53 (Asia/Almaty)
- Tool: Claude (claude.ai, agent workspace) — model: Claude Opus 5.5
- Purpose: generate the first working version of the site from requirements and design (context engineering: requirements, design docs, repository map, constraints, acceptance criteria)

## Exact prompt sent by the student

```
ROLE: You are my AI coding assistant for the TSIS #01 personal website (Software Engineering, KBTU). Generate the FIRST working version (Iteration 1) of the site.

CONTEXT (already agreed, see docs in the workspace):
- docs/01-requirements.md — FR-01..FR-14, NFR-01..NFR-10, US-01..US-09, AC-01..AC-13, backlog B-01..B-11
- docs/02-content-privacy-ethics.md — content inventory and what is public/omitted
- docs/03-design.md — sitemap, architecture, language switching, storage, decisions D-01..D-04, visual concept §9
- docs/mockups/home-desktop-concept.png — hi-fi concept of the home page
- content-draft/coursework.md — learning portfolio (completed / in progress / planned)
- Tracker with all facts about me (education, achievements, hobbies, plans, links)

GOAL OF ITERATION 1 (backlog B-01..B-05):
1. Vite + React 19 + TypeScript + Tailwind CSS project, React Router, i18next/react-i18next, Motion, lucide-react, self-hosted fonts via Fontsource.
2. Routes /:lang/{"",education,projects,activities,plans,contact,privacy} for lang in kk|ru|en|fr, root redirect (saved → browser → en), localized 404.
3. LangLayout: sets <html lang>, localized <title> and meta description, saves language; LanguageSwitcher keeps the current page (only the prefix changes).
4. Layout: header with numbered nav (01 home … 06 contact), language switcher, theme toggle (dark default, light option), mobile full-screen menu, footer with GitHub, LinkedIn, Privacy; "Skip to content" link.
5. Home page following the golden-ratio concept: hero as a golden rectangle tiled into Fibonacci squares, the largest with my intro, the next ones as navigation tiles; animated drawing of squares and the golden spiral; subtle neural-network background reacting to the cursor.
6. Content pages: Education (timeline + learning portfolio tabs), Projects (internship + 4 projects with stack, status, GitHub links), Activities (achievements, Mountain Kings, hobbies, skills as a 2-D "embedding space"), Plans, Contact (form UI with client-side validation and localized messages; the PHP API comes in Iteration 2), Privacy.
7. ALL human-readable text lives in src/locales/{en,ru}.json for this iteration (kk and fr files created with the same keys, filled in Iteration 2); facts like URLs, stack names and years live in src/data/.
8. public/.htaccess: HTTPS redirect, SPA rewrite to index.html (excluding /api/), UTF-8, basic security headers.
9. README.md and AGENTS.md (scope, commands, conventions, acceptance criteria).

CONSTRAINTS:
- Hosting: InfinityFree free plan (Apache + PHP 8.4 + MySQL, static files only, no Node on the server). Build output in dist/ is uploaded to htdocs.
- Use only true facts from my documents. Do NOT invent awards, numbers, dates or skills. No phone, address, grades, GPA, documents or photos.
- E-mail must not appear as plain text in the HTML (reveal on click).
- Accessibility: semantic landmarks, keyboard navigation with visible focus, contrast ≥ 4.5:1, alt text, all animations respect prefers-reduced-motion.
- Responsive from 360 px to 1920 px with no horizontal scroll.
- Original code and design (no templates copied); list every dependency and its license in the README.
- I am on Fedora Linux with Node 22 and npm 10; I build locally and commit to https://github.com/Pyrobyte06L/personal_website myself.

OUTPUT I NEED FROM YOU:
- The complete project as a downloadable archive, plus the exact terminal commands to install, run locally, build, and make the first commits with meaningful messages.
- A short list of what is done in this iteration, what is left for Iteration 2, and any risks you noticed.
```
