CREATE TABLE IF NOT EXISTS votes (
  id         TEXT    PRIMARY KEY,          -- クライアント生成UUID
  choice     TEXT    NOT NULL CHECK(choice IN ('japan', 'brazil')),
  emoji      TEXT    NOT NULL,             -- 払い出し絵文字
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch())
);
