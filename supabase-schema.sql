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
('Engine Overhaul (Top & General Overhaul)', 'Complete teardown, cylinder head gasket, piston ring replacement, valve seating, and precision block rebuild for engines with severe blow-by or oil consumption.', 120, 16500.00),
('Change Oil & Filter (Regular / Synthetic)', 'Engine flush, fresh high-grade motor oil, genuine OEM filter replacement, and 30-point fluid & safety audit for extreme city crawling traffic.', 45, 2200.00),
('Engine Tune Up & Spark Plugs Service', 'Spark plug replacement or cleaning, throttle body servicing, fuel injector cleaner, MAF/MAP sensor cleaning, and electronic idle calibration.', 60, 1850.00),
('Heavy PMS (Comprehensive Milestone Service)', 'Major periodic maintenance: complete fluids flush (brake, coolant, gear oil), all filters, belts inspection, spark plugs, and underchassis retorque.', 120, 5200.00),
('Clutch System Repair & Overhaul', 'Clutch disc, pressure plate, and release bearing replacement. Flywheel resurfacing, clutch master/secondary slave cylinder overhaul, and hydraulic bleeding.', 90, 3800.00),
('Brake Repair & Wheel Rotation', 'Brake pad & shoe replacement, caliper slider pin lubrication, brake fluid bleeding, computerized wheel balancing, and 4-wheel rotation.', 60, 2400.00),
('Brake Clearing & Rotor Resurfacing', 'Precision rotor disc refacing/resurfacing to eliminate brake shudder, squealing noises, uneven rotor grooves, and brake dust clearing.', 45, 1450.00),
('Engine Diagnostics & Troubleshooting', 'In-depth diagnosis for engine knocking, hesitation, misfires, vacuum leaks, cylinder compression test, and overheating root-cause investigation.', 60, 1500.00),
('Auto Electrical & Wiring System Repair', 'Alternator charging diagnostics, starter motor rebuild, phantom parasitic battery drain troubleshooting, headlight/tail light wiring, and fuse relays.', 60, 1750.00),
('Underchassis Repair & Suspension Overhaul', 'Replacement of worn ball joints, tie rod ends, rack ends, suspension bushings, stabilizer links, and shock absorbers for high-pothole city roads.', 90, 3200.00),
('EPS (Electronic Power Steering) Repair', 'EPS motor troubleshooting, torque sensor calibration, steering column noise reduction, EPS warning light troubleshooting, and electric rack repairs.', 90, 4200.00),
('OBD-II Computer Scanning & Reset', 'Digital scanner readout of Check Engine, ABS, SRS airbag, and AT/CVT fault codes, freeze-frame inspection, fault reset, and live sensor graphing.', 30, 750.00),
('ECU / ECM Engine Computer Repair', 'Advanced circuit board diagnostics, burnt driver transistor repair, capacitor refresh, flood water corrosion restoration, and engine computer testing.', 120, 6500.00),
('Painting & Collision Body Repair', 'Dent pulling (PDR & panel beating), scratch & collision repair, anti-rust primer coat, polyurethane oven-baked automotive painting, and mirror buffing.', 120, 3500.00)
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

-- 1. Services Policies
CREATE POLICY "Public can view active services" ON services FOR SELECT USING (is_active = TRUE);

-- 2. Customers Policies (Public booking flow)
CREATE POLICY "Public can insert customers" ON customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read customers" ON customers FOR SELECT USING (true);

-- 3. Vehicles Policies (Public booking flow)
CREATE POLICY "Public can insert vehicles" ON vehicles FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read vehicles" ON vehicles FOR SELECT USING (true);

-- 4. Blocked Slots Policies
CREATE POLICY "Public can read blocked slots" ON blocked_slots FOR SELECT USING (TRUE);
CREATE POLICY "Public can insert blocked slots" ON blocked_slots FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can delete blocked slots" ON blocked_slots FOR DELETE USING (true);

-- 5. Appointments Policies
CREATE POLICY "Public can read appointment times for slot calculation" ON appointments FOR SELECT USING (status != 'cancelled');
CREATE POLICY "Public can read appointments" ON appointments FOR SELECT USING (true);
CREATE POLICY "Public can insert appointments" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update appointments" ON appointments FOR UPDATE USING (true) WITH CHECK (true);
