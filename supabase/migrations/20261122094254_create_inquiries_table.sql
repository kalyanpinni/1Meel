/*
# Create inquiries table for contact form submissions

1. Purpose
- Stores all enquiries submitted through the 1 MEEL website contact form.
- Each row captures: name, email, mobile number, organisation, enquiry type,
  message, consent confirmation, optional SKU context, and submission timestamp.
- This is a single-tenant, no-auth application: the public contact form writes
  as the `anon` role. Only service_role (used by edge functions / admin tooling)
  can read all rows. The public cannot read any rows.

2. New Tables
- `inquiries`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — submitter's full name
  - `email` (text, not null) — submitter's email address
  - `mobile` (text, not null) — submitter's mobile number
  - `organisation` (text, nullable) — optional organisation name
  - `enquiry_type` (text, not null) — category: product / professional / institutional / partnership
  - `message` (text, not null) — the enquiry body
  - `consent` (boolean, not null, default false) — whether consent was given
  - `sku` (text, nullable) — optional product SKU context (e.g. 1MEEL-CR-40G)
  - `submitted_at` (timestamptz, default now()) — when the enquiry was submitted

3. Security
- Enable RLS on `inquiries`.
- GRANT INSERT to `anon, authenticated` so the public form can submit.
- GRANT SELECT, UPDATE to `service_role` so admin tooling / edge functions can read.
- INSERT policy for `anon, authenticated`: allow public inserts WITH CHECK (true)
  since this is an intentionally public submission endpoint.
- No SELECT policy for anon/authenticated: the public cannot read other people's enquiries.
  Only service_role bypasses RLS to read all rows.
- No UPDATE or DELETE policies for anon/authenticated: submissions cannot be modified
  or removed by the public.
*/

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  mobile text NOT NULL,
  organisation text,
  enquiry_type text NOT NULL,
  message text NOT NULL,
  consent boolean NOT NULL DEFAULT false,
  sku text,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Allow the public form to insert new enquiries
GRANT INSERT ON inquiries TO anon, authenticated;

-- Allow service_role (edge functions, admin) to read and update
GRANT SELECT, UPDATE ON inquiries TO service_role;

-- Public can insert enquiries (intentionally public submission endpoint)
DROP POLICY IF EXISTS "anon_insert_inquiries" ON inquiries;
CREATE POLICY "anon_insert_inquiries"
ON inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- No SELECT/UPDATE/DELETE policies for anon or authenticated:
-- the public cannot read, modify, or delete any enquiries.
-- Only service_role (which bypasses RLS) can read all rows.
