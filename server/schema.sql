-- Run once in phpMyAdmin (InfinityFree → MySQL Databases → phpMyAdmin → SQL tab).
-- Times are stored in UTC.
CREATE TABLE IF NOT EXISTS messages (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name       VARCHAR(80)  NOT NULL,
  email      VARCHAR(120) NOT NULL,
  message    TEXT         NOT NULL,
  lang       CHAR(2)      NOT NULL,
  ip_hash    CHAR(64)     NOT NULL,
  created_at DATETIME     NOT NULL,
  PRIMARY KEY (id),
  INDEX idx_rate (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
