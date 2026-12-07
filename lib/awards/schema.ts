import pool from '@/lib/db'

/**
 * Runtime schema for the award nomination flow.
 * Applied with CREATE TABLE IF NOT EXISTS — this is not a migration file.
 *
 * Admin approval (run in PostgreSQL when a nomination should go live):
 *
 *   UPDATE public.award_nominations
 *   SET status = 'approved', approved_at = NOW(), updated_at = NOW()
 *   WHERE application_number = 'PGA-2026-0000';
 */
const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS public.award_master_categories (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255),
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.award_sub_categories (
  id UUID PRIMARY KEY,
  master_category_id UUID NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255),
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS award_sub_categories_master_idx
  ON public.award_sub_categories (master_category_id);

CREATE TABLE IF NOT EXISTS public.award_nominations (
  id UUID PRIMARY KEY,
  application_number VARCHAR(40) UNIQUE NOT NULL,
  master_category_id VARCHAR(100),
  master_category_name VARCHAR(255) NOT NULL,
  sub_category_id VARCHAR(100),
  sub_category_name VARCHAR(255) NOT NULL,
  award_type VARCHAR(20) NOT NULL,
  package_key VARCHAR(40),
  package_name VARCHAR(80),
  base_amount_paise INT NOT NULL DEFAULT 0,
  gst_amount_paise INT NOT NULL DEFAULT 0,
  total_amount_paise INT NOT NULL DEFAULT 0,
  full_name VARCHAR(255) NOT NULL,
  organisation_name VARCHAR(255) NOT NULL,
  whatsapp_mobile VARCHAR(30) NOT NULL,
  email VARCHAR(255) NOT NULL,
  city VARCHAR(255),
  state VARCHAR(255),
  city_id VARCHAR(100),
  location_label TEXT,
  profile_photo_url TEXT,
  business_logo_url TEXT,
  user_id VARCHAR(100),
  is_existing_member BOOLEAN NOT NULL DEFAULT FALSE,
  status VARCHAR(30) NOT NULL DEFAULT 'submitted',
  payment_status VARCHAR(30) NOT NULL DEFAULT 'not_required',
  razorpay_order_id VARCHAR(80),
  razorpay_payment_id VARCHAR(80),
  razorpay_signature TEXT,
  profile_snapshot JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  approved_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS award_nominations_email_idx
  ON public.award_nominations (email);

CREATE INDEX IF NOT EXISTS award_nominations_status_idx
  ON public.award_nominations (status);

CREATE TABLE IF NOT EXISTS public.award_votes (
  id UUID PRIMARY KEY,
  nomination_id UUID NOT NULL,
  voter_name VARCHAR(255) NOT NULL,
  voter_email VARCHAR(255) NOT NULL,
  voter_phone VARCHAR(30),
  voter_city VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (nomination_id, voter_email)
);
`

let ready: Promise<void> | null = null

export function ensureAwardTables(): Promise<void> {
  if (!ready) {
    ready = pool.query(SCHEMA_SQL).then(() => undefined).catch((err) => {
      ready = null
      throw err
    })
  }
  return ready
}

export function makeApplicationNumber(): string {
  const year = new Date().getFullYear()
  const serial = Math.floor(1000 + Math.random() * 9000)
  return `PGA-${year}-${serial}`
}
