-- Auto Wäsche - Production Database Schema
-- Run this in your Supabase SQL Editor

-- ============================================================
-- EXTENSIONS
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- ENUMS
-- ============================================================
CREATE TYPE booking_status AS ENUM (
  'pending',
  'confirmed',
  'in_progress',
  'completed',
  'cancelled'
);

CREATE TYPE gallery_category AS ENUM (
  'exterior',
  'interior',
  'before_after',
  'detailing',
  'other'
);

CREATE TYPE vehicle_type AS ENUM (
  'sedan',
  'suv',
  'truck',
  'van',
  'coupe',
  'convertible',
  'hatchback',
  'wagon',
  'other'
);

-- ============================================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- TABLE: profiles (admin users only)
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email       TEXT NOT NULL,
  full_name   TEXT,
  avatar_url  TEXT,
  role        TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'superadmin')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: services
-- ============================================================
CREATE TABLE IF NOT EXISTS services (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            TEXT NOT NULL,
  name_ar         TEXT,
  description     TEXT NOT NULL,
  description_ar  TEXT,
  price           NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  image_url       TEXT,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER services_updated_at
  BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_services_is_active ON services(is_active);
CREATE INDEX idx_services_sort_order ON services(sort_order);

-- ============================================================
-- TABLE: customers
-- ============================================================
CREATE TABLE IF NOT EXISTS customers (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name     TEXT NOT NULL,
  phone         TEXT NOT NULL UNIQUE,
  total_bookings INTEGER NOT NULL DEFAULT 0,
  total_spent   NUMERIC(10, 2) NOT NULL DEFAULT 0,
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER customers_updated_at
  BEFORE UPDATE ON customers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_created_at ON customers(created_at DESC);

-- ============================================================
-- TABLE: bookings
-- ============================================================
CREATE TABLE IF NOT EXISTS bookings (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id     UUID REFERENCES customers(id) ON DELETE SET NULL,
  service_id      UUID NOT NULL REFERENCES services(id) ON DELETE RESTRICT,
  customer_name   TEXT NOT NULL,
  customer_phone  TEXT NOT NULL,
  vehicle_brand   TEXT NOT NULL,
  vehicle_model   TEXT NOT NULL,
  vehicle_type    vehicle_type NOT NULL,
  preferred_date  DATE NOT NULL,
  preferred_time  TIME NOT NULL,
  status          booking_status NOT NULL DEFAULT 'pending',
  notes           TEXT,
  service_name    TEXT NOT NULL,
  service_price   NUMERIC(10, 2) NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_bookings_customer_id ON bookings(customer_id);
CREATE INDEX idx_bookings_service_id ON bookings(service_id);
CREATE INDEX idx_bookings_preferred_date ON bookings(preferred_date);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_created_at ON bookings(created_at DESC);
CREATE INDEX idx_bookings_customer_phone ON bookings(customer_phone);

-- Unique: no two bookings at exact same date+time slot (unless one is cancelled)
CREATE UNIQUE INDEX idx_bookings_no_duplicate
  ON bookings(preferred_date, preferred_time)
  WHERE status NOT IN ('cancelled');

-- ============================================================
-- TABLE: gallery
-- ============================================================
CREATE TABLE IF NOT EXISTS gallery (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title       TEXT,
  image_url   TEXT NOT NULL,
  category    gallery_category NOT NULL DEFAULT 'other',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER gallery_updated_at
  BEFORE UPDATE ON gallery
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_gallery_category ON gallery(category);
CREATE INDEX idx_gallery_is_featured ON gallery(is_featured);
CREATE INDEX idx_gallery_sort_order ON gallery(sort_order);

-- ============================================================
-- TABLE: reviews
-- ============================================================
CREATE TABLE IF NOT EXISTS reviews (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name   TEXT NOT NULL,
  customer_phone  TEXT,
  rating          SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment         TEXT NOT NULL,
  is_approved     BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_reviews_is_approved ON reviews(is_approved);
CREATE INDEX idx_reviews_is_featured ON reviews(is_featured);
CREATE INDEX idx_reviews_rating ON reviews(rating);

-- ============================================================
-- TABLE: settings
-- ============================================================
CREATE TABLE IF NOT EXISTS settings (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key         TEXT NOT NULL UNIQUE,
  value       TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER settings_updated_at
  BEFORE UPDATE ON settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_settings_key ON settings(key);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admins can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- services
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active services"
  ON services FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Admins can manage services"
  ON services FOR ALL
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid()
  ));

-- customers
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage customers"
  ON customers FOR ALL
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid()
  ));

-- bookings
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins can view and manage all bookings"
  ON bookings FOR ALL
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid()
  ));

-- gallery
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view gallery"
  ON gallery FOR SELECT
  USING (TRUE);

CREATE POLICY "Admins can manage gallery"
  ON gallery FOR ALL
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid()
  ));

-- reviews
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved reviews"
  ON reviews FOR SELECT
  USING (is_approved = TRUE);

CREATE POLICY "Anyone can submit reviews"
  ON reviews FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins can manage reviews"
  ON reviews FOR ALL
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid()
  ));

-- settings
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view settings"
  ON settings FOR SELECT
  USING (TRUE);

CREATE POLICY "Admins can manage settings"
  ON settings FOR ALL
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid()
  ));

-- ============================================================
-- FUNCTION: auto-create profile on signup
-- ============================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- FUNCTION: upsert customer stats after booking
-- ============================================================
CREATE OR REPLACE FUNCTION sync_customer_stats()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE customers
    SET
      total_bookings = total_bookings + 1,
      total_spent = total_spent + NEW.service_price,
      updated_at = NOW()
    WHERE id = NEW.customer_id;
  END IF;

  IF TG_OP = 'UPDATE' THEN
    IF OLD.status != 'cancelled' AND NEW.status = 'cancelled' THEN
      UPDATE customers
      SET
        total_bookings = GREATEST(total_bookings - 1, 0),
        total_spent = GREATEST(total_spent - NEW.service_price, 0),
        updated_at = NOW()
      WHERE id = NEW.customer_id;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER bookings_sync_customer_stats
  AFTER INSERT OR UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION sync_customer_stats();

-- ============================================================
-- STORAGE BUCKETS (run after enabling storage)
-- ============================================================
-- INSERT INTO storage.buckets (id, name, public) VALUES ('gallery', 'gallery', TRUE);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('services', 'services', TRUE);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('settings', 'settings', TRUE);

-- ============================================================
-- SEED DATA: Default settings
-- ============================================================
INSERT INTO settings (key, value) VALUES
  ('business_name', 'Auto Wäsche'),
  ('phone', '+966 50 535 0890'),
  ('instagram', 'https://www.instagram.com/auto.wascheksa'),
  ('google_maps', 'https://maps.app.goo.gl/1FYyifCuQJVY9pfK6'),
  ('address', 'Jeddah, Saudi Arabia'),
  ('logo_url', NULL),
  ('primary_color', '#FFC107'),
  ('hours_friday', '16:00-02:00'),
  ('hours_saturday', '15:00-01:00'),
  ('hours_sunday', '15:00-01:00'),
  ('hours_monday', '15:00-01:00'),
  ('hours_tuesday', '15:00-01:00'),
  ('hours_wednesday', '15:00-01:00'),
  ('hours_thursday', '15:00-01:00')
ON CONFLICT (key) DO NOTHING;

-- ============================================================
-- SEED DATA: Sample services
-- ============================================================
INSERT INTO services (name, description, price, duration_minutes, is_active, sort_order) VALUES
  ('Basic Wash', 'Exterior hand wash, windows, and tire shine. Perfect for regular maintenance.', 60, 30, TRUE, 1),
  ('Premium Wash', 'Full exterior wash, interior vacuum, dashboard wipe, windows inside & out.', 120, 60, TRUE, 2),
  ('Full Detail', 'Complete interior & exterior detailing. Clay bar, polish, wax, leather conditioning.', 350, 180, TRUE, 3),
  ('Interior Deep Clean', 'Deep vacuum, steam cleaning, upholstery shampooing, odor elimination.', 200, 120, TRUE, 4),
  ('Paint Protection Film', 'Professional PPF installation to protect your paintwork from chips and scratches.', 800, 240, TRUE, 5),
  ('Ceramic Coating', 'Nano-ceramic coating for long-lasting gloss and hydrophobic protection (2-year warranty).', 1200, 300, TRUE, 6)
ON CONFLICT DO NOTHING;
