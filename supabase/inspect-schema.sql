-- INSPECT SCHEMA
-- List columns for campaigns and brand_presets to debug type mismatch
SELECT table_name, column_name, data_type 
FROM information_schema.columns 
WHERE table_name IN ('campaigns', 'brand_presets')
ORDER BY table_name, ordinal_position;
