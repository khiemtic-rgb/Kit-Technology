-- Requests sent through the contact / demo forms on kittech.vn (D1: kittech-leads).
-- Retention: rows are deleted 24 months after created_at by the Worker cron.
CREATE TABLE IF NOT EXISTS lead (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  form_type TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  message TEXT NOT NULL,
  page TEXT NOT NULL,
  consent_version TEXT NOT NULL,
  consent_at TEXT NOT NULL,
  ip_hash TEXT,
  user_agent TEXT,
  email_status TEXT NOT NULL DEFAULT 'pending',
  email_attempts INTEGER NOT NULL DEFAULT 0,
  email_last_error TEXT,
  email_updated_at TEXT
);
CREATE INDEX IF NOT EXISTS lead_created_at ON lead (created_at);
CREATE INDEX IF NOT EXISTS lead_ip_recent ON lead (ip_hash, created_at);
CREATE INDEX IF NOT EXISTS lead_email_status ON lead (email_status, email_attempts);
