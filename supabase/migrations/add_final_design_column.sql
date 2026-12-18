-- Add final_design_url column to flyer_requests
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'flyer_requests' AND column_name = 'final_design_url'
    ) THEN
        ALTER TABLE flyer_requests ADD COLUMN final_design_url TEXT;
    END IF;
END $$;

-- Create designs storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('designs', 'designs', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Allow authenticated users (admins) to upload to designs bucket
DROP POLICY IF EXISTS "Authenticated users can upload designs" ON storage.objects;
CREATE POLICY "Authenticated users can upload designs"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'designs'
    AND auth.role() = 'authenticated'
);

-- Allow public read access to designs (or authenticated if preferred, but public is easier for download links)
DROP POLICY IF EXISTS "Public read access for designs" ON storage.objects;
CREATE POLICY "Public read access for designs"
ON storage.objects FOR SELECT
USING (bucket_id = 'designs');
