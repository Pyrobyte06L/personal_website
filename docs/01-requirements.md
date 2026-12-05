# T1. Requirements Baseline and Agile Plan

Project: Personal website of Miroslav Sklyar (TSIS #01, Software Engineering, KBTU)
Public URL (target): https://24b031107.freedev.app
Repository: https://github.com/Pyrobyte06L/personal_website
Document version: 1.0 — 2026-12-05

---

## 1. Vision

A fast, accessible, multilingual personal website that presents Miroslav Sklyar as a third-year Computer Systems and Software student at KBTU who is growing into an ML / Data engineer. It must work equally well on a phone and on a laptop, in Kazakh, Russian, English and French.

## 2. Target audience

| Audience | What they want |
|---|---|
| Course teacher and teaching assistants | Check that all required content, languages and engineering evidence are present |
| Recruiters / internship mentors (Kazakhstan) | Understand skills, projects and experience in 1–2 minutes |
| French university admission staff | Read a short French profile: education, motivation, plans for a master's degree in France |
| Classmates / community | Find contacts, GitHub and projects |

## 3. User goals

- G-1: Read the information in a language the visitor understands (kk / ru / en / fr).
- G-2: Quickly see education, completed subjects, projects and achievements.
- G-3: Contact the owner without the owner exposing unnecessary personal data.
- G-4: Use the site on any common device, including with keyboard only or a screen reader.

## 4. Scope

**In scope**
- 6 main pages: Home, Education, Projects, Activities (achievements, extracurricular, hobbies), Plans, Contact; plus a Privacy statement and a 404 page.
- 4 languages: Kazakh, Russian, English (required by the assignment) and French (additional).
- Contact form with client-side and server-side validation; messages stored in MySQL.
- Responsive layout, light/dark theme, subtle animations that respect reduced-motion settings.
- Deployment on InfinityFree free hosting with a free subdomain over HTTPS.

**Out of scope (exclusions)**
- Authentication / private area (optional in the brief; excluded to avoid a cosmetic login without a real threat model).
- Photographs of the owner or other people.
- CMS / admin panel; blog; comments.
- E-mail sending from the server (PHP `mail()` is restricted on InfinityFree).
- Analytics, trackers, advertising.

## 5. Constraints

- C-1: Hosting must be InfinityFree free plan with a free subdomain; no purchases.
- C-2: InfinityFree runs only static files + PHP 8.4 + MySQL (no Node.js / Python runtime on the server).
- C-3: Deadline: 2026-12-06 23:59:59 (Almaty time).
- C-4: Individual work; every line of code must be explainable by the student.
- C-5: Free tiers of AI tools only.
- C-6: No private identifiers, home address, phone number, grades or documents may be published.

## 6. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Deadline missed because of the volume of documentation | Medium | High | Work in two short iterations; write docs alongside the code |
| R-02 | Poor Kazakh / French translation | Medium | Medium | Self-review; native-speaker check of Kazakh where possible; record limitations honestly |
| R-03 | SPA routes return 404 on Apache hosting | High | High | `.htaccess` rewrite to `index.html` |
| R-04 | New domain not visible for up to 72 h (DNS caching) | Medium | Medium | Domain created on day 1; test via another network/device |
| R-05 | AI generates false or inflated claims | Medium | High | Every factual statement checked against the student's own answers and CV |
| R-06 | Spam via contact form | Medium | Low | Honeypot field, server-side validation, per-IP rate limit |
| R-07 | Database credentials leaked to GitHub | Low | High | `config.php` excluded by `.gitignore`; only `config.example.php` committed |
| R-08 | InfinityFree anti-bot JS challenge blocks non-browser API clients | High | Low | API is used only same-origin from the browser; documented as a limitation |

---

## 7. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The site shall provide all content in Kazakh, Russian, English and French. | Must |
| FR-02 | A language selector shall be available in the header of every page; switching language shall keep the visitor on the same page (only the language prefix in the URL changes, e.g. `/en/projects` → `/kk/projects`). | Must |
| FR-03 | On the first visit the site shall choose the language from the browser settings (fallback: English) and remember the visitor's later choice in local storage. | Should |
| FR-04 | The Home page shall show a short introduction, key highlights and links to the other sections. | Must |
| FR-05 | The Education page shall show KBTU, the major (Computer Systems and Software, School of Information Technology and Engineering, 2024–2028 expected), the previous high school (Gymnasium No. 4 named after A. S. Pushkin, Almaty, class of 2024) and the learning portfolio: completed subjects with a short description of each, current-semester subjects marked "in progress" and planned subjects from the curriculum. Grades and GPA are not shown. | Must |
| FR-06 | The Projects page shall list projects and experience, each with a description, technology stack, status and a link to GitHub when it is safe to publish. | Must |
| FR-07 | The Activities page shall list achievements, extracurricular activities and hobbies. | Must |
| FR-08 | The Plans page shall describe future study and career plans. | Must |
| FR-09 | The Contact page shall provide a form (name, e-mail, message) with client-side and server-side validation and localized validation, success and error messages; valid messages shall be stored in a MySQL database. | Must |
| FR-10 | The Contact page shall show GitHub and LinkedIn links and reveal the e-mail address only on user action, so the address is not present as plain text in the HTML. | Should |
| FR-11 | Every page shall link to a Privacy statement (in the current language) explaining what data the site collects and why. | Must |
| FR-12 | Unknown URLs shall show a localized 404 page with links back to the main pages. | Should |
| FR-13 | The visitor shall be able to switch between light and dark themes; dark is the default (part of the visual identity) and the choice is remembered. | Could |
| FR-14 | Each page shall have a localized `<title>` and meta description. | Must |

## 8. Non-functional requirements

| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Responsiveness | Layout works from 360 px to 1920 px width without horizontal scrolling or overlapping elements. | Manual check at 360, 768, 1366, 1920 px |
| NFR-02 | Accessibility | Semantic landmarks, skip link, keyboard navigation with visible focus, text contrast ≥ 4.5:1, alternative text for images, animations disabled when `prefers-reduced-motion` is set. | Lighthouse Accessibility ≥ 90; manual keyboard test |
| NFR-03 | Performance | Fast first load on mobile. | Lighthouse Performance ≥ 85 (mobile); JS bundle ≤ 250 KB gzip |
| NFR-04 | Privacy | No phone, home address, grades, documents or photos; no analytics or third-party trackers; form data used only to reply. | Content review checklist |
| NFR-05 | Security | HTTPS only; input validation on server; prepared SQL statements; no secrets in the repository; honeypot and rate limit on the form; basic security headers. | Code review + tests |
| NFR-06 | Usability | Every main page reachable in one click from any page; language change in at most two clicks; consistent navigation and terminology in all languages. | Manual user test |
| NFR-07 | Maintainability | All texts stored in one JSON file per language, separate from components; TypeScript; README and AGENTS.md describe commands and conventions. | Repository review |
| NFR-08 | Internationalization | UTF-8 everywhere; `<html lang>` matches the current language; Kazakh letters (ә ғ қ ң ө ұ ү һ і) render correctly on the deployed site. | Deployed-site check |
| NFR-09 | Compatibility | Works in current Chrome, Firefox, Edge and mobile Safari/Chrome. | Manual check |
| NFR-10 | Dependability | If the contact API is unavailable, the form shows a localized error and keeps the entered text; the rest of the site works without the backend. Source is backed up in GitHub. | Error-handling test |

---

## 9. User stories and acceptance criteria

**US-01 — Language switching**
As a visitor, I want to switch the site language, so that I can read it in Kazakh, Russian, English or French.
- **AC-01** — Given I am on `/en/projects`, when I choose "Қазақша" in the language selector, then the URL becomes `/kk/projects`, all visible text is in Kazakh and `<html lang="kk">` is set.
- **AC-02** — Given I previously chose French, when I open the site root `/` again, then I am redirected to `/fr/`.

**US-02 — Education**
As a teacher, I want to see my student's education, so that I can verify the required content.
- **AC-03** — Given I open the Education page in any language, when it loads, then KBTU, the major, study years, the previous high school and the list of completed subjects with descriptions are shown.

**US-03 — Projects**
As a recruiter, I want to browse projects with their technologies and links, so that I can judge practical skills.
- **AC-04** — Given I open the Projects page, when I look at any project card, then it shows a title, description, technology stack and status, and its GitHub link opens in a new tab with `rel="noopener noreferrer"`.

**US-04 — Mobile navigation**
As a visitor on a phone, I want a compact menu, so that I can reach every page easily.
- **AC-05** — Given the viewport is 375 px wide, when I tap the menu button, then all main pages and the language selector are shown, the menu closes after I choose a page, and no page scrolls horizontally.

**US-05 — Contact form**
As a visitor, I want to send a message, so that I can contact the owner without knowing their phone number.
- **AC-06** — Given the e-mail field is empty or invalid, when I press Send, then a localized error appears next to the field and no request is sent.
- **AC-07** — Given all fields are valid, when I press Send, then a localized success message appears and the message is saved in the database.
- **AC-08** — Given the server is unavailable, when I press Send, then a localized error appears and my text stays in the form.

**US-06 — Accessibility**
As a keyboard or screen-reader user, I want accessible navigation, so that I can use the site without a mouse.
- **AC-09** — Given I use only the keyboard, when I press Tab from the top of a page, then a "Skip to content" link appears first and every link and button can be reached with a visible focus indicator.
- **AC-10** — Given my system has "reduce motion" enabled, when I open any page, then decorative animations are not played.

**US-07 — Privacy**
As a visitor, I want to know what data the site collects, so that I can decide whether to use the form.
- **AC-11** — Given I am on any page, when I open "Privacy" from the footer, then the privacy statement is shown in the current language and describes what the form stores, why, and that there are no trackers.

**US-08 — Protected e-mail**
As the site owner, I want my e-mail hidden from bots, so that I receive less spam.
- **AC-12** — Given I open the Contact page, when I press "Show e-mail", then the address appears and the `mailto:` link works, and the address is not present as plain text in the page's HTML source.

**US-09 — Lost visitor**
As a visitor who followed a wrong link, I want a helpful page, so that I do not get lost.
- **AC-13** — Given I open `/ru/unknown-page`, when the page loads, then a 404 page in Russian with links to the main pages is shown.

---

## 10. Prioritized backlog

| # | Item | Covers | Priority | Iteration |
|---|---|---|---|---|
| B-01 | Project skeleton: Vite + React + TS + Tailwind, routing with language prefix | FR-02, NFR-07 | Must | 1 |
| B-02 | i18n infrastructure: JSON per language, `<html lang>`, titles/meta | FR-01, FR-14, NFR-08 | Must | 1 |
| B-03 | Layout: header, responsive menu, language selector, footer, skip link | FR-02, NFR-01, NFR-02, US-04 | Must | 1 |
| B-04 | Content pages in EN and RU: Home, Education, Projects, Activities, Plans | FR-04–FR-08 | Must | 1 |
| B-05 | First deployment to InfinityFree with `.htaccess` | NFR-05, C-1 | Must | 1 |
| B-06 | Kazakh translation and review | FR-01 | Must | 2 |
| B-07 | Contact form + PHP API + MySQL table | FR-09, US-05 | Must | 2 |
| B-08 | Privacy page, protected e-mail, 404 page | FR-10–FR-12 | Must | 2 |
| B-09 | French translation | FR-01 | Should | 2 |
| B-10 | Animations with reduced-motion support; dark/light theme | FR-13, NFR-02 | Could | 2 |
| B-11 | Testing, agentic review, fixes | NFR-01–NFR-10 | Must | 2 |

## 11. Iterations and change log

**Iteration 0 — Planning (2026-12-05)**
Changes made after analysing the brief together with the AI assistant:
- The student first planned to replace English with French. The brief requires Kazakh, Russian **and** English, so French was moved to an additional fourth language.
- The first stack idea was FastAPI (backend) + React (frontend). FastAPI cannot run on InfinityFree (PHP only), so the backend was reduced to one PHP endpoint, and the frontend is built into static files.
- The subdomain uses the student ID (`24b031107.freedev.app`) following the example in the brief.
- A custom SSL certificate turned out to be unnecessary: free InfinityFree subdomains are covered by a system-wide certificate.

**Iteration 1 — MVP:** B-01 … B-05 (2026-12-05)
- Visual design changed after owner feedback: the plain wireframe was replaced by the golden-ratio / ML concept (`docs/mockups/`).
- FR-13 changed: dark theme is the default instead of following the OS setting (dark is part of the visual identity).
- Dependencies reduced (decision D-05 in the design document): own router and i18n layer instead of React Router and i18next; plain CSS instead of Tailwind; no animation or icon library.
- Kazakh and French locale files created with English placeholder text; translation moved to Iteration 2.
- The contact form calls `/api/contact.php`; until the PHP endpoint exists the form shows the localized "server error" message (this already demonstrates AC-08).
**Iteration 2 — Completion and quality:** B-06 … B-11
- After the first local run the student reported two defects (AI exchange 02): Kazakh/French pages still showed English placeholders, and the "next" marker on the Plans curve was off the line. Kazakh and French translations were completed (B-06, B-09) and the plot markers are now computed from the curve itself.
- Two more display defects reported by the student were fixed (axis label clipped in ru/fr; word too long for the smallest golden tile).
- B-07 done: `public/api/contact.php` + MySQL table, verified with 13 automated checks (`docs/tests/api-test-log.md`).
- Project cards now link to the real repositories provided by the student.
- Deployment to InfinityFree; one production defect (blank page, incomplete upload) found and fixed (AI exchange 04).
- Agentic code review by an independent AI agent: 15 findings — 9 accepted, 4 corrected, 1 partially accepted, 1 rejected (`docs/05-agentic-review.md`); robots.txt and sitemap added, light-theme contrast and a routing crash fixed.

**Teacher supervision checkpoints**

The teacher announced that the five supervision checkpoint meetings are not required for this submission. Instead, each iteration ended with a self-review against the acceptance criteria, carried out with the AI assistant and recorded in this change log and in `03_AI_Evidence.pdf`.

**Iteration 0 — additional change (2026-12-05):** the major name was corrected from "Computing and Software" (CV wording) to the official name "Computer Systems and Software" from the transcript; the subject list was taken from the official transcript and working curriculum, without grades.
