# AI exchange 03 — Contact API (implementation, Iteration 2)

- Date: 2026-12-05 ~21:03 (Asia/Almaty)
- Tool / model: Claude (claude.ai agent workspace) — Claude Opus 5.5
- Student's message: "Теперь всё чётко. Давай дальше" ("Now everything is clear. Let's go on.")
- Backlog: B-07 (contact form + PHP API + MySQL), FR-09, US-05, AC-06 – AC-08

## Output

| File | Purpose |
|---|---|
| `public/api/contact.php` | POST endpoint: method/content-type/origin checks, 8 KB limit, JSON parsing, honeypot, validation identical to the client, rate limit (3 per 10 min per salted IP hash), PDO prepared INSERT, error codes instead of texts |
| `public/api/.htaccess` | Denies HTTP access to `config.php`, disables directory listing |
| `server/schema.sql` | `messages` table (utf8mb4, index for the rate-limit query) — run once in phpMyAdmin |
| `server/config.example.php` | Template; the real `config.php` is created only on the server and is git-ignored |

Design choices made in this exchange:
- Times are computed in PHP (UTC) instead of SQL `NOW() - INTERVAL`, so the query is portable and could be tested with SQLite in the sandbox.
- The API returns codes (`email_invalid`), the client translates them → validation messages exist in 4 languages without duplicating texts in PHP.
- `config.php` returns an array (no globals), and an optional `dsn` key allows a test database.

## Verification

13 automated checks, all passed — see `docs/tests/api-test-log.md` (curl + headless Chrome end-to-end).

## Student's evaluation

_To be filled in by the student._
