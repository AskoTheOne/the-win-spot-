-- =============================================
-- DEBUG: INSPECT IDs & LOGOS
-- Purpose: See if brand_presets has "7" or "UUIDs".
-- =============================================

-- 1. Check Brand Presets (ID, Logo)
SELECT id, name, logo_url 
FROM brand_presets 
ORDER BY created_at DESC 
LIMIT 5;

-- 2. Check Recent Campaigns (Linked Preset ID)
SELECT id, name, brand_preset_id, created_at 
FROM campaigns 
ORDER BY created_at DESC 
LIMIT 5;

-- 3. Check Exact Column Types
SELECT table_name, column_name, data_type 
FROM information_schema.columns 
WHERE table_name IN ('brand_presets', 'campaigns') 
AND column_name LIKE '%id'
ORDER BY table_name, column_name;
