# AI exchange 02 — Defect report after the first local run (debugging + i18n)

- Date: 2026-12-05 20:40 (Asia/Almaty)
- Tool / model: Claude (claude.ai agent workspace) — Claude Opus 5.5
- Type: testing → debugging → implementation (Iteration 2, backlog B-06, B-09)

## Student's message (exact)

> Так, моменты важные, во-первых у сайт нет казахского языка и французского
> На последнем скрине будто бы кружок съехал тупо на слове next
> Пушить я пока ничего не буду, нужно решить эти проблемы

(Translation: "Important points: first, the site has no Kazakh and French. On the last screenshot the circle on the word *next* looks shifted. I won't push anything yet — these problems must be fixed first.")

Evidence attached by the student: `docs/screenshots/iteration1/local-01…05-*.png` (local run with Vite 7.3.8; `/kk/` and `/fr/` showing English text; Plans page with the *next* marker off the curve).

## Assistant's analysis

| # | Defect | Root cause | Classification |
|---|---|---|---|
| D-1 | `/kk/` and `/fr/` show English | `kk.json` / `fr.json` were English placeholders by design of Iteration 1 (B-06, B-09 planned for Iteration 2) — but FR-01 / AC-01 cannot pass until they are translated | Planned work, blocks AC-01 |
| D-2 | Marker "next" not on the loss curve | Marker coordinates were hard-coded `[400, 226]`; the cubic Bézier passes through ≈ `(400, 213)` at that x. "now" was also slightly off | Real defect |

## Changes made

1. **Kazakh translation** of all 280+ strings (`src/locales/kk.json`) and **French translation** (`src/locales/fr.json`, with French typography: non-breaking spaces before `: ; ! ?` and inside « »).
2. Course titles that are official English names (e.g. *Programming Principles I*) are kept in English in every language, as on the transcript; general-education subjects are translated.
3. **DescentPlot**: marker positions are now computed from the actual SVG path with `getPointAtLength()` at fixed fractions (now = 0.1, next = 0.5, goal = 1.0), so they always lie on the curve; the rolling ball ends exactly on "goal".

## Verification

- Script check: all four locale files have identical key sets; no string in kk/fr is left identical to English except proper names (KBTU Study Hub, Mountain Kings, φ formula …).
- Headless Chrome: 8 pages × kk/fr at 1440 px and 6 pages at 375 px — no console errors, no horizontal scroll.
- The 16 acceptance-criteria checks from exchange 01 re-run: 16/16 pass.
- Screenshots: `docs/screenshots/iteration2/`.

## Follow-up defects found by the student (20:59)

> Так, ну изменения я закомитил, погоди пока с шагом с базой данных, смотри, у меня где график, строка на русском и французском урезается

("I committed the changes. Wait with the database step — look, on the chart the label is cut off in Russian and French.") Evidence: `docs/screenshots/iteration2/local-09…11-*.png`.

| # | Defect | Root cause | Fix |
|---|---|---|---|
| D-3 | Axis label "время →" / "temps →" cut at the bottom | The label baseline was placed at y = 320, exactly the bottom edge of the 320-unit viewBox, so letters with descenders (р, p) were clipped. The Kazakh "уақыт" looked fine only by chance | viewBox height 340, label at y = 324, `overflow: visible` on the SVG |
| D-4 | (noticed by the assistant on the student's Kazakh screenshot) the word "Байланыс" did not fit into the smallest golden tile (~67 px) | Text length differs per language; the smallest Fibonacci square cannot fit any word reliably | On wide screens the smallest tile shows an envelope icon; the word stays visually hidden for screen readers and is shown in the mobile layout |

Verified after the fix: `docs/screenshots/iteration2/plot-ru.png`, `plot-fr.png`, `hero-kk.png`, `m-tiles-kk.png`.

## Remaining risk

The Kazakh text was translated by the AI and reviewed by the student (Kazakh A2); a native-speaker review is still recommended and is recorded as a known limitation if not obtained.

## Student's evaluation

_To be filled in by the student._
