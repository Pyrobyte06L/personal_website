# AI exchange 05 — Agentic code review: exact prompt

- Date: 2026-12-05 ~22:40 (Asia/Almaty)
- Tool / model: Claude (claude.ai agent workspace) — a separate sub-agent (Claude Opus 5.5) launched with a fresh context. It had NOT seen the development conversation and was given read-only access to the repository copy.
- Context engineering: the prompt lists the requirement documents, repository map, conventions, the live PageSpeed scores and the hosting behaviour, and asks for verified, file/line-specific findings including uncertain ones.

## Exact prompt

```
You are an independent senior code reviewer. You have NOT seen how this project was built. Review the code of a student's personal website and report findings. Do NOT modify any files — read only.

Project location (read-only): /home/claude/tsis01/site
- Requirements and acceptance criteria: docs/01-requirements.md (FR-01..FR-14, NFR-01..NFR-10, AC-01..AC-13)
- Privacy rules: docs/02-content-privacy-ethics.md
- Design/architecture: docs/03-design.md
- Agent instructions/conventions: AGENTS.md
- Frontend: React 19 + TypeScript + Vite, own router (src/router), own i18n (src/i18n, src/locales/{kk,ru,en,fr}.json), components in src/components, pages in src/pages, styles in src/styles
- Backend: public/api/contact.php (PHP 8.4, PDO, MySQL), public/api/.htaccess, server/schema.sql, server/config.example.php
- Hosting config: public/.htaccess (InfinityFree shared hosting, Apache). Deployed at https://24b031107.freedev.app (you cannot access it).
- Note: node_modules are not installed here; you cannot run `npm`. PHP CLI (`php -l`) is available if useful.

Live-site facts you can use: Google PageSpeed Insights on the deployed site gave Mobile: Performance 97, Accessibility 100, Best Practices 92, SEO 91; Desktop: 100/100/92/91. On InfinityFree, unknown paths are rewritten to index.html by the SPA rule in public/.htaccess (so e.g. /robots.txt currently returns the HTML page).

Review the code against:
1. The requirements and acceptance criteria (is anything required missing or incorrectly implemented?)
2. Security (input validation, injection, XSS, secrets handling, headers/CSP, rate limiting, error leakage, CSRF/origin checks)
3. Accessibility (WCAG 2.1 AA: semantics, labels, focus management, keyboard, ARIA usage, reduced motion, contrast)
4. Maintainability and correctness (TypeScript typing, dead code, duplication, i18n completeness across the 4 locale files, edge cases, React effects/cleanup, performance)
5. SEO/best practices that could explain the 92/91 scores

Be concrete and verify each finding by reading the actual code — no generic advice. For each finding give:
- ID (R-01, R-02, …), severity (high / medium / low), category
- file path and line number(s)
- what is wrong and why it matters (with a short code quote)
- a specific suggested fix

Aim for 10–15 high-quality findings, ordered by severity. Include at least one finding that you are uncertain about and say why. Finish with a short overall assessment (3–5 sentences). Return the report as Markdown text in your final message.
```

The complete response is stored unchanged in `05-agentic-review-response.md`.
