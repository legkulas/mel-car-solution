-- =====================================================================
-- Mel Gives Car Solution - Database Schema
-- Run this in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- =====================================================================

-- 0. Enable extension for range exclusion checks (prevents double bookings)
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- 1. Services Table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    duration_minutes INT NOT NULL DEFAULT 60,
    price_estimate NUMERIC(8, 2),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed Initial Services with Philippine Peso (₱) pricing & local road context
INSERT INTO services (name, description, duration_minutes, price_estimate) VALUES
('Comprehensive PMS & Full Synthetic Oil Change', 'Formulated for severe stop-and-go city idling (EDSA/C5). Includes 4L–5L synthetic motor oil, OEM filter, 30-point flood/underchassis safety audit, and essential fluid top-offs.', 60, 3200.00),
('Heavy-Traffic Brake Service & Ceramic Pad Replacement', 'Critical for bumper-to-bumper city traffic and steep highway ramps. Rotor wear measurement, caliper pin lubrication, brake fluid test, and ceramic pad installation.', 90, 2850.00),
('Tag-Ulan & Flood Water Underchassis Inspection', 'Specialized post-flood or rainy season checkup. Full inspection of steering rack boots, suspension bushings, ball joints, wheel bearing seals, and exhaust rust protection.', 60, 1450.00),
('Computer Diagnostics & High-Heat Aircon Inspection', '35°C+ tropical heat diagnostics. OBD-II sensor scanner review, alternator charging test, 12V battery health, cabin AC vent cooling pressure, and radiator fan motor check.', 60, 1800.00),
('Radiator Coolant & ATF / CVT Transmission Flush', 'Prevents engine overheating and transmission slippage in brutal midday traffic jams. Pressurized coolant exchange and transmission fluid refresh.', 90, 3950.00),
('Camber Alignment, Wheel Balancing & Tire Rotation', 'Corrects steering drift caused by street potholes, concrete ruts, and road work. Electronic wheel balancing, tire rotation, and tire pressure calibration.', 45, 1200.00)
ON CONFLICT DO NOTHING;

-- 2. Customers Table
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Vehicles Table
CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    year INT NOT NULL,
    make VARCHAR(50) NOT NULL,
    model VARCHAR(50) NOT NULL,
    license_plate VARCHAR(20),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Blocked Slots (Holidays, Lunch Breaks, Emergency Bay Maintenance)
CREATE TABLE IF NOT EXISTS blocked_slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    reason VARCHAR(255) DEFAULT 'Mechanic Unavailable',
    CONSTRAINT valid_block_range CHECK (end_time > start_time)
);

-- 5. Appointments Table (With Exclusion Constraint Against Overlaps)
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id),
    vehicle_id UUID NOT NULL REFERENCES vehicles(id),
    service_id UUID NOT NULL REFERENCES services(id),
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'confirmed' 
        CHECK (status IN ('confirmed', 'in_progress', 'completed', 'cancelled', 'no_show')),
    customer_notes TEXT,
    mechanic_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    
    CONSTRAINT valid_appointment_range CHECK (end_time > start_time),
    
    -- Absolute database-level lock to prevent double-booking
    EXCLUDE USING gist (
        tsrange(start_time, end_time) WITH &&
    ) WHERE (status != 'cancelled')
);

-- Fast lookup indexes
CREATE INDEX IF NOT EXISTS idx_appointments_range ON appointments (start_time, end_time);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments (status);
CREATE INDEX IF NOT EXISTS idx_vehicles_customer ON vehicles (customer_id);

-- Row Level Security (RLS) setup
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Public read policies for booking flow
CREATE POLICY "Public can view active services" ON services FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public can read appointment times for slot calculation" ON appointments FOR SELECT USING (status != 'cancelled');
CREATE POLICY "Public can read blocked slots" ON blocked_slots FOR SELECT USING (TRUE);
