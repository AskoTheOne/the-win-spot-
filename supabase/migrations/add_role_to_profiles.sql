-- Add role column to profiles table
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS role text DEFAULT 'user';

-- Update the specific user to be super_admin (Replace with actual email or ID)
-- Example: 
-- UPDATE profiles SET role = 'super_admin' WHERE id IN (SELECT id FROM auth.users WHERE email = 'admin@admin.com');
