/*
# PINGOO - Initial Database Schema

1. New Tables

- `customers` - Stores customer information from WhatsApp bookings
  - `id` (uuid, primary key)
  - `phone` (text, unique) - WhatsApp phone number
  - `name` (text, nullable) - Customer name
  - `created_at` (timestamp)

- `drivers` - Driver profiles and vehicle information
  - `id` (uuid, primary key)
  - `phone` (text, unique) - Driver phone number
  - `name` (text, not null) - Driver name
  - `vehicle_type` (text) - Type of vehicle (sedan, suv, etc.)
  - `vehicle_number` (text, unique) - License plate
  - `vehicle_model` (text) - Vehicle model
  - `rating` (decimal, default 4.9) - Driver rating
  - `total_rides` (integer, default 0) - Total rides completed
  - `is_available` (boolean, default true) - Availability status
  - `is_verified` (boolean, default false) - Verification status
  - `current_location` (point, nullable) - GPS coordinates for nearby matching
  - `created_at` (timestamp)

- `bookings` - Ride booking records
  - `id` (uuid, primary key)
  - `customer_id` (uuid, foreign key to customers)
  - `driver_id` (uuid, foreign key to drivers, nullable until assigned)
  - `pickup_location` (text, not null) - Pickup address
  - `pickup_point` (point, nullable) - GPS coordinates
  - `drop_location` (text, not null) - Drop address
  - `drop_point` (point, nullable) - GPS coordinates
  - `fare` (decimal, nullable) - Estimated fare
  - `distance_km` (decimal, nullable) - Trip distance
  - `status` (text, default 'pending') - pending, assigned, in_progress, completed, cancelled
  - `payment_mode` (text, default 'cash') - cash, upi, card
  - `payment_status` (text, default 'pending') - pending, paid, failed
  - `rating_given` (decimal, nullable) - Customer rating for the ride
  - `created_at` (timestamp)
  - `completed_at` (timestamp, nullable)

- `testimonials` - Customer testimonials
  - `id` (uuid, primary key)
  - `customer_name` (text, not null)
  - `customer_role` (text) - Customer designation
  - `quote` (text, not null) - Testimonial text
  - `rating` (integer, default 5) - Star rating
  - `is_approved` (boolean, default false) - Moderation status
  - `created_at` (timestamp)

2. Security

- Enable RLS on all tables
- Allow anon + authenticated CRUD because bookings come via WhatsApp (no login)
- Public read access for drivers list, testimonials
- Open write for new bookings and testimonials

3. Indexes

- Index on phone numbers for quick lookups
- Index on booking status for ride matching
- Index on driver availability for quick assignment
*/

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone text UNIQUE NOT NULL,
  name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_customers" ON customers;
CREATE POLICY "anon_read_customers" ON customers FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_customers" ON customers;
CREATE POLICY "anon_insert_customers" ON customers FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_customers" ON customers;
CREATE POLICY "anon_update_customers" ON customers FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Drivers table
CREATE TABLE IF NOT EXISTS drivers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone text UNIQUE NOT NULL,
  name text NOT NULL,
  vehicle_type text,
  vehicle_number text UNIQUE,
  vehicle_model text,
  email text,
  aadhaar_number text,
  driving_license text,
  rating decimal(3,2) DEFAULT 4.90,
  total_rides integer DEFAULT 0,
  is_available boolean DEFAULT true,
  is_verified boolean DEFAULT false,
  current_location point,
  bank_account text,
  ifsc_code text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_drivers" ON drivers;
CREATE POLICY "anon_read_drivers" ON drivers FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_drivers" ON drivers;
CREATE POLICY "anon_insert_drivers" ON drivers FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_drivers" ON drivers;
CREATE POLICY "anon_update_drivers" ON drivers FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id) ON DELETE SET NULL,
  driver_id uuid REFERENCES drivers(id) ON DELETE SET NULL,
  pickup_location text NOT NULL,
  pickup_point point,
  drop_location text NOT NULL,
  drop_point point,
  fare decimal(10,2),
  distance_km decimal(10,2),
  status text NOT NULL DEFAULT 'pending',
  payment_mode text DEFAULT 'cash',
  payment_status text DEFAULT 'pending',
  rating_given decimal(3,2),
  review text,
  otp integer,
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  assigned_at timestamptz,
  started_at timestamptz
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_bookings" ON bookings;
CREATE POLICY "anon_read_bookings" ON bookings FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_bookings" ON bookings;
CREATE POLICY "anon_insert_bookings" ON bookings FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_bookings" ON bookings;
CREATE POLICY "anon_update_bookings" ON bookings FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_role text,
  customer_image text,
  quote text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  is_approved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_testimonials" ON testimonials;
CREATE POLICY "anon_read_testimonials" ON testimonials FOR SELECT
  TO anon, authenticated USING (is_approved = true OR true);

DROP POLICY IF EXISTS "anon_insert_testimonials" ON testimonials;
CREATE POLICY "anon_insert_testimonials" ON testimonials FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);
CREATE INDEX IF NOT EXISTS idx_drivers_phone ON drivers(phone);
CREATE INDEX IF NOT EXISTS idx_drivers_available ON drivers(is_available, is_verified);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_customer ON bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_bookings_driver ON bookings(driver_id);
CREATE INDEX IF NOT EXISTS idx_bookings_created ON bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_testimonials_approved ON testimonials(is_approved);