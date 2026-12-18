-- Add new columns for the public trial request flow
ALTER TABLE trial_requests 
  ADD COLUMN IF NOT EXISTS full_name text,
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS city text,
  ADD COLUMN IF NOT EXISTS business_type text,
  ADD COLUMN IF NOT EXISTS challenges text[];

-- Ensure old columns that are no longer collected are not required
ALTER TABLE trial_requests ALTER COLUMN user_id DROP NOT NULL;
ALTER TABLE trial_requests ALTER COLUMN email DROP NOT NULL;
