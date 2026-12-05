# Contact API — automated test log (local)

- Date: 2026-12-05 ~21:05 (Asia/Almaty)
- Environment: PHP 8.3.6 built-in server in the assistant's sandbox, SQLite instead of MySQL (same SQL, `dsn` overridden in a test-only `config.php`), requests with `curl`
- Endpoint: `public/api/contact.php`

| # | Request | Expected | Actual |
|---|---|---|---|
| A-01 | `GET /api/contact.php` | 405 `method_not_allowed` | 405 ✔ |
| A-02 | POST with `application/x-www-form-urlencoded` | 415 | 415 ✔ |
| A-03 | POST with malformed JSON | 400 `bad_request` | 400 ✔ |
| A-04 | POST with `Origin: https://evil.example` | 403 `forbidden` | 403 ✔ |
| A-05 | All fields empty | 422 `name_required`, `email_required`, `message_required` | 422 ✔ |
| A-06 | Name 1 char, e-mail `x@`, message "hi" | 422 `name_length`, `email_invalid`, `message_length` | 422 ✔ |
| A-07 | Honeypot `website` filled | 201, nothing stored | 201, 0 rows ✔ |
| A-08 | 3 valid messages (Kazakh/Cyrillic text) | 201 × 3, stored as UTF-8 | 201 × 3, 3 rows, text intact ✔ |
| A-09 | 4th valid message within 10 min | 429 `rate_limited` | 429 ✔ |
| A-10 | Body > 8 KB | 413 `too_large` | 413 ✔ |
| A-11 | Name `x'); DROP TABLE messages;--`, message with `<script>` | Stored literally, table intact | Stored as text, table intact ✔ (prepared statements) |
| A-12 | `config.php` missing | 503 `server`, no details leaked | 503 ✔ |
| A-13 | End-to-end in headless Chrome: `/kk/contact`, valid form | Kazakh success message, form cleared, row stored | "Рақмет! Хабарламаңыз жіберілді.", cleared, row stored ✔ |

IP addresses are stored only as a 64-character HMAC-SHA256 hash.
The same checks must be repeated on the deployed site with MySQL (see testing document).
