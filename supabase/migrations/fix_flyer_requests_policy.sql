-- Drop existing update policy if it exists to avoid conflicts
DROP POLICY IF EXISTS "Users can update their own flyer requests" ON flyer_requests;
DROP POLICY IF EXISTS "Enable update for users based on user_id" ON flyer_requests;

-- Create comprehensive update policy
CREATE POLICY "Users can update their own flyer requests"
ON flyer_requests FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Ensure RLS is enabled
ALTER TABLE flyer_requests ENABLE ROW LEVEL SECURITY;
