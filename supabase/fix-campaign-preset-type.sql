-- =============================================
-- FIX CAMPAIGN SCHEMA (Brand Preset ID Type - Force)
-- Purpose: Change 'campaigns.brand_preset_id' from UUID to BIGINT
-- The frontend sends an integer (e.g., 7), but the DB expects UUID, causing errors.
-- =============================================

-- 1. DROP CONSTRAINT FIRST (Critical Fix)
-- The existing constraint prevents changing the column type because it links to a UUID column.
ALTER TABLE campaigns DROP CONSTRAINT IF EXISTS campaigns_brand_preset_id_fkey;

-- 2. Alter the column type safely
-- If current values are UUIDs, they will be NULLed.
-- If current values are numeric strings (e.g. "7"), they will be kept.
ALTER TABLE campaigns 
ALTER COLUMN brand_preset_id TYPE bigint 
USING (
    CASE 
        -- Check if it looks like an integer
        WHEN brand_preset_id::text ~ '^[0-9]+$' THEN brand_preset_id::text::bigint 
        ELSE NULL 
    END
);

-- Note: We are SKIPPING adding the foreign key constraint back because of type mismatch (BigInt vs UUID).
-- This breaks referential integrity but fixes the immediate "Invalid Syntax" error.
