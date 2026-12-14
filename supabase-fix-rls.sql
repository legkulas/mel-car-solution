-- =====================================================================
-- Mel Gives Car Solution - Row Level Security (RLS) Quick Fix
-- Run this script in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/wflixsltzvibjykhrbty/sql
-- =====================================================================

-- 1. Customers Table: Allow public patrons to register & look up their records
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert customers" ON customers;
CREATE POLICY "Public can insert customers" ON customers
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can read customers" ON customers;
CREATE POLICY "Public can read customers" ON customers
  FOR SELECT USING (true);

-- 2. Vehicles Table: Allow public patrons to register & view vehicle records
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert vehicles" ON vehicles;
CREATE POLICY "Public can insert vehicles" ON vehicles
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can read vehicles" ON vehicles;
CREATE POLICY "Public can read vehicles" ON vehicles
  FOR SELECT USING (true);

-- 3. Appointments Table: Allow public booking creation & schedule viewing
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert appointments" ON appointments;
CREATE POLICY "Public can insert appointments" ON appointments
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can read appointment times for slot calculation" ON appointments;
CREATE POLICY "Public can read appointment times for slot calculation" ON appointments
  FOR SELECT USING (status != 'cancelled');

DROP POLICY IF EXISTS "Public can read appointments" ON appointments;
CREATE POLICY "Public can read appointments" ON appointments
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can update appointments" ON appointments;
CREATE POLICY "Public can update appointments" ON appointments
  FOR UPDATE USING (true) WITH CHECK (true);

-- 4. Blocked Slots Table: Allow reading and managing blocked workshop slots
ALTER TABLE blocked_slots ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read blocked slots" ON blocked_slots;
CREATE POLICY "Public can read blocked slots" ON blocked_slots
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can insert blocked slots" ON blocked_slots;
CREATE POLICY "Public can insert blocked slots" ON blocked_slots
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can delete blocked slots" ON blocked_slots;
CREATE POLICY "Public can delete blocked slots" ON blocked_slots
  FOR DELETE USING (true);
