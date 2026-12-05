<?php
/**
 * Contact form endpoint — POST /api/contact.php (FR-09, US-05, AC-06 – AC-08).
 *
 * Request:  JSON {name, email, message, lang, website}   ("website" is a honeypot and must be empty)
 * Response: 201 {ok:true} | 422 {ok:false, errors:{field: code}} | 429 {ok:false, error:"rate_limited"}
 *           | 4xx/5xx {ok:false, error:"<code>"}
 * Error codes are translated on the client, so the API itself is language-neutral.
 *
 * Security: POST + JSON only, same-origin check, size limit, server-side validation (authoritative),
 * honeypot, per-IP rate limit with a salted hash instead of the IP, PDO prepared statements,
 * credentials in config.php (server only, never in Git), no internal details in responses.
 */
declare(strict_types=1);

ini_set('display_errors', '0'); // never leak warnings or paths into the JSON response (review R-06)

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const MAX_BODY = 8192;
const RATE_LIMIT = 3;          // messages …
const RATE_WINDOW = 600;       // … per 10 minutes per IP hash
const LANGS = ['kk', 'ru', 'en', 'fr'];

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

// 1. Method, content type and origin
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
    respond(415, ['ok' => false, 'error' => 'unsupported_media_type']);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== parse_url('//' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST)) {
    respond(403, ['ok' => false, 'error' => 'forbidden']);
}

// 2. Body
$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || strlen($raw) > MAX_BODY) {
    respond(413, ['ok' => false, 'error' => 'too_large']);
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'bad_request']);
}

// Every field must be a string (arrays/objects are rejected, review R-06)
foreach (['name', 'email', 'message', 'lang', 'hp_company'] as $field) {
    if (isset($data[$field]) && !is_string($data[$field])) {
        respond(400, ['ok' => false, 'error' => 'bad_request']);
    }
}

// 3. Honeypot: bots fill hidden fields. Pretend success, store nothing.
if (trim((string)($data['hp_company'] ?? '')) !== '') {
    respond(201, ['ok' => true]);
}

// 4. Validation — same rules as the client (src/components/ContactForm.tsx)
$name    = trim((string)($data['name'] ?? ''));
$email   = trim((string)($data['email'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
$lang    = in_array($data['lang'] ?? '', LANGS, true) ? $data['lang'] : 'en';

$errors = [];
$nameLen = mb_strlen($name);
if ($name === '') {
    $errors['name'] = 'name_required';
} elseif ($nameLen < 2 || $nameLen > 80) {
    $errors['name'] = 'name_length';
}
if ($email === '') {
    $errors['email'] = 'email_required';
} elseif (mb_strlen($email) > 120 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    $errors['email'] = 'email_invalid';
}
$msgLen = mb_strlen($message);
if ($message === '') {
    $errors['message'] = 'message_required';
} elseif ($msgLen < 10 || $msgLen > 2000) {
    $errors['message'] = 'message_length';
}
if ($errors) {
    respond(422, ['ok' => false, 'errors' => $errors]);
}

// 5. Configuration (exists only on the server)
$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) {
    error_log('contact.php: config.php is missing');
    respond(503, ['ok' => false, 'error' => 'server']);
}
$config = require $configFile;
if (!is_array($config) || str_starts_with((string)($config['ip_salt'] ?? ''), 'CHANGE_ME')) {
    error_log('contact.php: config.php is invalid or still contains placeholders');
    respond(503, ['ok' => false, 'error' => 'server']);
}

try {
    $dsn = $config['dsn'] ?? sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', $config['db_host'], $config['db_name']);
    $pdo = new PDO($dsn, $config['db_user'] ?? null, $config['db_pass'] ?? null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    // 6. Rate limit by salted hash of the IP (the IP itself is never stored)
    $ipHash = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown', (string)$config['ip_salt']);
    $now = time();
    $since = gmdate('Y-m-d H:i:s', $now - RATE_WINDOW);
    $count = $pdo->prepare('SELECT COUNT(*) FROM messages WHERE ip_hash = ? AND created_at > ?');
    $count->execute([$ipHash, $since]);
    if ((int)$count->fetchColumn() >= RATE_LIMIT) {
        respond(429, ['ok' => false, 'error' => 'rate_limited']);
    }

    // 7. Store
    $insert = $pdo->prepare(
        'INSERT INTO messages (name, email, message, lang, ip_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    );
    $insert->execute([$name, $email, $message, $lang, $ipHash, gmdate('Y-m-d H:i:s', $now)]);
    respond(201, ['ok' => true]);
} catch (Throwable $e) {
    error_log('contact.php: ' . $e->getMessage()); // details stay in the server log
    respond(500, ['ok' => false, 'error' => 'server']);
}
