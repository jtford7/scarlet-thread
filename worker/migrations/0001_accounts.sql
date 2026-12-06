-- Accounts, sign-in, and highlights/notes sync. Times are milliseconds since 1970 (Date.now()).

-- One row per person. plan is 'free' until Stripe sets it; features are decided by canUse() in src/index.js.
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT,
  name TEXT,
  picture TEXT,
  plan TEXT NOT NULL DEFAULT 'free',
  created_at INTEGER NOT NULL
);

-- How a person signs in: ('google', Google's account id), later ('facebook', ...) and ('email', address).
CREATE TABLE identities (
  provider TEXT NOT NULL,
  subject TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (provider, subject)
);
CREATE INDEX identities_user ON identities(user_id);

-- Signed-in browsers. Only a SHA-256 hash of the cookie's token is stored, so a copy of the database cannot sign anyone in.
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX sessions_user ON sessions(user_id);

-- Highlights and notes from source/notes.js, one row per item, stored as the reader keeps it (JSON).
-- updated_at is the item's own `u`; the newest edit wins. A deleted item stays as a marker (deleted = 1, data NULL)
-- so a device that still has an old copy cannot bring it back.
CREATE TABLE annotations (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  data TEXT,
  updated_at INTEGER NOT NULL,
  deleted INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, id)
);
