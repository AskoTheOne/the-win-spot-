-- =============================================
-- FIX: ALLOW PUBLIC READ FOR BRAND PRESETS
-- Problem: Strict RLS blocked Game Players (Anon Users) from seeing presets.
-- =============================================

-- 1. Drop the restrictive "View Own" policy
DROP POLICY IF EXISTS "Users can view own presets" ON brand_presets;

-- 2. Create Public Read Policy
-- Allows ANYONE to SELECT (Read) brand presets.
-- Needed because Games are public, and they link to Presets.
CREATE POLICY "Public Read Access"
ON brand_presets FOR SELECT
USING (true);

-- 3. Keep Write Policies Strict (Already there, but safe to verify)
-- Users can only Insert/Update/Delete their OWN presets.
