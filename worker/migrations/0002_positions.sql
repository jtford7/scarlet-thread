-- My positions: the view a reader marks on each Compare Traditions topic (source/theology.js), synced by source/account.js.
-- view is a view id from theology-data.js, or '' once cleared (kept so an older choice on another device cannot return).
-- updated_at is the choice's own `u`; the newest wins.
CREATE TABLE positions (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  view TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, topic)
);
