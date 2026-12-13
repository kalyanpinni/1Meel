/*
# Tighten inquiries table privileges

## Why
The initial migration granted only INSERT to anon/authenticated, but the
security posture shows SELECT, INSERT, UPDATE, DELETE are all available
to both roles. This is broader than intended — the public should only be
able to INSERT (submit a form), never read, modify, or delete enquiries.

## Changes
1. REVOKE SELECT, UPDATE, DELETE from anon and authenticated on inquiries.
2. Re-grant INSERT only to anon and authenticated.
3. Ensure service_role retains SELECT, UPDATE for admin/edge function use.

## Security impact
- anon/authenticated: INSERT only (public form submissions)
- service_role: SELECT, UPDATE (admin tooling, bypasses RLS)
- No SELECT/UPDATE/DELETE policy exists for anon/authenticated, so even
  with a table-level grant, RLS would block those operations. But we
  remove the grants anyway for defense in depth.
*/

REVOKE SELECT, UPDATE, DELETE ON inquiries FROM anon, authenticated;
REVOKE INSERT ON inquiries FROM anon, authenticated;

-- Re-grant INSERT only
GRANT INSERT ON inquiries TO anon, authenticated;

-- Ensure service_role can read and update
GRANT SELECT, UPDATE ON inquiries TO service_role;
