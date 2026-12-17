-- =============================================================================
-- Migration: Make Customer Email Nullable
-- Supports Philippine phone-first patrons by removing NOT NULL constraint
-- =============================================================================

ALTER TABLE customers ALTER COLUMN email DROP NOT NULL;

-- Ensure an index exists on phone for fast lookup during repeat bookings
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);
