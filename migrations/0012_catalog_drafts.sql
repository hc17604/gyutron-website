-- Internal product preparation and review. Approved records stay in this workspace.
CREATE TABLE catalog_drafts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  model TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','in_review','approved')),
  version INTEGER NOT NULL DEFAULT 1 CHECK(version > 0),
  request_hash TEXT NOT NULL DEFAULT '',
  created_by TEXT NOT NULL,
  updated_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX idx_catalog_drafts_recent ON catalog_drafts(updated_at DESC,id);
CREATE INDEX idx_catalog_drafts_status ON catalog_drafts(status,updated_at DESC,id);
