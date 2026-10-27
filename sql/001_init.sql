-- Run once in Neon SQL Editor (or via psql) after creating the database.
-- Stores Zana Hub profile data keyed by WorkOS user id.

CREATE TABLE IF NOT EXISTS user_profiles (
  workos_user_id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student', 'tutor')),
  display_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS user_profiles_email_idx ON user_profiles (email);
