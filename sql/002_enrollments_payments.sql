-- Run once in Neon SQL Editor (or via psql) after 001_init.sql.
-- Course enrollments and the M-Pesa payments made for them.
--
-- A learner has one enrollment per course. It starts as 'pending' and becomes
-- 'active' (lessons unlocked) when a payment for the amount due is confirmed:
-- the full fee, or the deposit for courses with instalments.

CREATE TABLE IF NOT EXISTS enrollments (
  reference TEXT PRIMARY KEY,
  workos_user_id TEXT NOT NULL,
  course_slug TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  method TEXT NOT NULL CHECK (method IN ('mpesa', 'bank')),
  plan TEXT NOT NULL CHECK (plan IN ('full', 'deposit')),
  total INTEGER NOT NULL CHECK (total > 0),
  amount_due INTEGER NOT NULL CHECK (amount_due > 0),
  amount_paid INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (workos_user_id, course_slug)
);

-- One row per STK prompt sent; a learner may need several tries (cancelled, wrong PIN)
CREATE TABLE IF NOT EXISTS mpesa_payments (
  checkout_request_id TEXT PRIMARY KEY,
  merchant_request_id TEXT NOT NULL,
  enrollment_reference TEXT NOT NULL REFERENCES enrollments (reference) ON DELETE CASCADE,
  phone TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK (amount > 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed')),
  result_code INTEGER,
  result_desc TEXT,
  receipt_number TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS mpesa_payments_enrollment_idx
  ON mpesa_payments (enrollment_reference, created_at DESC);

-- Bank transfers are confirmed by staff once the money shows in the account:
--
--   UPDATE enrollments
--   SET status = 'active', amount_paid = amount_due, updated_at = NOW()
--   WHERE reference = 'ZH-261116-K7Q4';
