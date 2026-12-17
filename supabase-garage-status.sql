-- ==============================================================================
-- Mel Gives Car Solution: Garage Operational Status Schema
-- Persists Kuya Mel's real-time workshop availability (open, lunch_pause, day_closed)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS garage_status (
    id VARCHAR(20) PRIMARY KEY DEFAULT 'current',
    status VARCHAR(20) NOT NULL DEFAULT 'open'
        CHECK (status IN ('open', 'lunch_pause', 'day_closed')),
    reason VARCHAR(255) DEFAULT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed initial status row if not already present
INSERT INTO garage_status (id, status, updated_at)
VALUES ('current', 'open', NOW())
ON CONFLICT (id) DO NOTHING;

-- Enable Row Level Security (RLS)
ALTER TABLE garage_status ENABLE ROW LEVEL SECURITY;

-- Allow public anonymous/authenticated read access to display status on the customer landing page
DROP POLICY IF EXISTS "Allow public read access to garage_status" ON garage_status;
CREATE POLICY "Allow public read access to garage_status"
    ON garage_status FOR SELECT
    USING (true);

-- Allow administrative service role full mutation access
DROP POLICY IF EXISTS "Allow service role full access to garage_status" ON garage_status;
CREATE POLICY "Allow service role full access to garage_status"
    ON garage_status FOR ALL
    USING (true)
    WITH CHECK (true);
