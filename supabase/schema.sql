-- 2 Kings Media — CRM Schema
-- Run this in Supabase SQL Editor: supabase.com → your project → SQL Editor

-- ── Inquiries (auto-populated from contact form) ──────────────────────────
CREATE TABLE IF NOT EXISTS inquiries (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service         text NOT NULL,
  event_type      text,
  date            text,
  no_date         boolean DEFAULT false,
  location        text,
  duration        text,
  message         text,
  name            text NOT NULL,
  email           text NOT NULL,
  phone           text NOT NULL,
  organization    text,
  budget          text,
  referral        text,
  status          text NOT NULL DEFAULT 'new',
  -- status values: new | contacted | quote_sent | booked | closed | lost
  notes           text,
  hubspot_contact_id text,
  hubspot_deal_id    text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ── Clients ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS clients (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name            text NOT NULL,
  email           text NOT NULL,
  phone           text,
  organization    text,
  city            text,
  state           text DEFAULT 'NC',
  notes           text,
  hubspot_contact_id text,
  inquiry_id      uuid REFERENCES inquiries(id) ON DELETE SET NULL,
  total_projects  int NOT NULL DEFAULT 0,
  total_revenue   int NOT NULL DEFAULT 0, -- stored in cents
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ── Projects (booked shoots) ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS projects (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id       uuid REFERENCES clients(id) ON DELETE SET NULL,
  inquiry_id      uuid REFERENCES inquiries(id) ON DELETE SET NULL,
  title           text NOT NULL,
  service         text NOT NULL,
  event_type      text,
  shoot_date      date,
  location        text,
  duration        text,
  status          text NOT NULL DEFAULT 'booked',
  -- status values: booked | in_progress | delivered | invoiced | complete | cancelled
  amount_cents    int,
  notes           text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ── Quotes ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS quotes (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id      uuid REFERENCES inquiries(id) ON DELETE SET NULL,
  client_id       uuid REFERENCES clients(id) ON DELETE SET NULL,
  project_id      uuid REFERENCES projects(id) ON DELETE SET NULL,
  service         text NOT NULL,
  amount_cents    int NOT NULL,
  description     text,
  status          text NOT NULL DEFAULT 'draft',
  -- status values: draft | sent | accepted | declined | expired
  sent_at         timestamptz,
  responded_at    timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ── Contracts ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contracts (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id      uuid REFERENCES projects(id) ON DELETE SET NULL,
  client_id       uuid REFERENCES clients(id) ON DELETE SET NULL,
  title           text NOT NULL,
  file_url        text,   -- Supabase Storage public URL
  file_name       text,
  file_size_bytes int,
  status          text NOT NULL DEFAULT 'pending',
  -- status values: pending | sent | signed | complete
  signed_at       timestamptz,
  notes           text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

-- ── Auto-update updated_at ───────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER inquiries_updated_at  BEFORE UPDATE ON inquiries  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER clients_updated_at    BEFORE UPDATE ON clients    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER projects_updated_at   BEFORE UPDATE ON projects   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER quotes_updated_at     BEFORE UPDATE ON quotes     FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER contracts_updated_at  BEFORE UPDATE ON contracts  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── RLS (disable for now — admin-only access via server-side key) ─────────
ALTER TABLE inquiries  DISABLE ROW LEVEL SECURITY;
ALTER TABLE clients    DISABLE ROW LEVEL SECURITY;
ALTER TABLE projects   DISABLE ROW LEVEL SECURITY;
ALTER TABLE quotes     DISABLE ROW LEVEL SECURITY;
ALTER TABLE contracts  DISABLE ROW LEVEL SECURITY;
