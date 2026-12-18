-- Fix DELETE policy for brand_presets
-- This allows users to delete brand presets they created

DROP POLICY IF EXISTS "Users can delete their own brand presets" ON brand_presets;

CREATE POLICY "Users can delete their own brand presets"
ON brand_presets
FOR DELETE
USING (auth.uid() = user_id);

-- Ensure other policies exist just in case (Idempotent)

DROP POLICY IF EXISTS "Users can insert their own brand presets" ON brand_presets;
CREATE POLICY "Users can insert their own brand presets"
ON brand_presets
FOR INSERT
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own brand presets" ON brand_presets;
CREATE POLICY "Users can update their own brand presets"
ON brand_presets
FOR UPDATE
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own brand presets" ON brand_presets;
CREATE POLICY "Users can view their own brand presets"
ON brand_presets
FOR SELECT
USING (auth.uid() = user_id);
