-- =============================================
-- FIX STORAGE POLICIES (Logos Bucket)
-- Purpose: Ensure the 'logos' bucket is PUBLIC and has correct RLS policies.
-- Run this in Supabase SQL Editor
-- =============================================

-- 1. Create 'logos' bucket if it doesn't exist, and ensure it is PUBLIC
INSERT INTO storage.buckets (id, name, public)
VALUES ('logos', 'logos', true)
ON CONFLICT (id) DO UPDATE
SET public = true;

-- 2. Drop existing policies to avoid conflicts (Clean Slate)
DROP POLICY IF EXISTS "Public Access to Logos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated Uploads to Logos" ON storage.objects;
DROP POLICY IF EXISTS "Owner Update Logos" ON storage.objects;
DROP POLICY IF EXISTS "Owner Delete Logos" ON storage.objects;

-- 3. Policy: Public Read Access (Essential for Game View)
-- Allows ANYONE (including unauthenticated game players) to view the logos.
CREATE POLICY "Public Access to Logos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'logos');

-- 4. Policy: Authenticated Upload Access
-- Allows logged-in users to upload their logos.
CREATE POLICY "Authenticated Uploads to Logos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'logos');

-- 5. Policy: Owner Update Access
-- Allows users to update their own files.
CREATE POLICY "Owner Update Logos"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'logos' AND owner = auth.uid());

-- 6. Policy: Owner Delete Access
-- Allows users to delete their own files.
CREATE POLICY "Owner Delete Logos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'logos' AND owner = auth.uid());
