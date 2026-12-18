-- ============================================
-- Add Design Request Fields & Ensure Credits Column
-- ============================================

-- 1. Ensure flyer_credits column exists on profiles
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'profiles' AND column_name = 'flyer_credits'
    ) THEN
        ALTER TABLE profiles ADD COLUMN flyer_credits INTEGER DEFAULT 0;
    END IF;
END $$;

-- 2. Add new columns to flyer_requests
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'flyer_requests' AND column_name = 'campaign_id'
    ) THEN
        ALTER TABLE flyer_requests ADD COLUMN campaign_id BIGINT;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'flyer_requests' AND column_name = 'campaign_name'
    ) THEN
        ALTER TABLE flyer_requests ADD COLUMN campaign_name TEXT;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'flyer_requests' AND column_name = 'logo_url'
    ) THEN
        ALTER TABLE flyer_requests ADD COLUMN logo_url TEXT;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'flyer_requests' AND column_name = 'business_domain'
    ) THEN
        ALTER TABLE flyer_requests ADD COLUMN business_domain TEXT;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'flyer_requests' AND column_name = 'description'
    ) THEN
        ALTER TABLE flyer_requests ADD COLUMN description TEXT;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'flyer_requests' AND column_name = 'created_at'
    ) THEN
        ALTER TABLE flyer_requests ADD COLUMN created_at TIMESTAMPTZ DEFAULT now();
    END IF;
END $$;

-- 3. Enable RLS and add policies for flyer_requests
ALTER TABLE flyer_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (safe re-run)
DROP POLICY IF EXISTS "Users can insert their own flyer requests" ON flyer_requests;
DROP POLICY IF EXISTS "Users can view their own flyer requests" ON flyer_requests;

-- Users can insert their own requests
CREATE POLICY "Users can insert their own flyer requests"
ON flyer_requests FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can view their own requests
CREATE POLICY "Users can view their own flyer requests"
ON flyer_requests FOR SELECT
USING (auth.uid() = user_id);

-- 4. Ensure logos storage bucket exists and has proper policies
INSERT INTO storage.buckets (id, name, public)
VALUES ('logos', 'logos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Allow authenticated users to upload to logos bucket
DROP POLICY IF EXISTS "Authenticated users can upload logos" ON storage.objects;
CREATE POLICY "Authenticated users can upload logos"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'logos'
    AND auth.role() = 'authenticated'
);

-- Allow public read access to logos
DROP POLICY IF EXISTS "Public read access for logos" ON storage.objects;
CREATE POLICY "Public read access for logos"
ON storage.objects FOR SELECT
USING (bucket_id = 'logos');

-- 6. Grant usage permissions (Crucial step)
GRANT ALL ON TABLE flyer_requests TO authenticated;
GRANT ALL ON TABLE flyer_requests TO service_role;
GRANT ALL ON TABLE flyer_requests TO anon; -- Optional, good for reading if public

-- 7. Verify columns
SELECT column_name, data_type FROM information_schema.columns
WHERE table_name = 'flyer_requests'
ORDER BY ordinal_position;
