-- Drop existing check constraint if it exists
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.check_constraints 
        WHERE constraint_name = 'flyer_requests_status_check'
    ) THEN
        ALTER TABLE flyer_requests DROP CONSTRAINT flyer_requests_status_check;
    END IF;
END $$;

-- Add updated check constraint including 'working_on'
ALTER TABLE flyer_requests 
ADD CONSTRAINT flyer_requests_status_check 
CHECK (status IN ('pending', 'working_on', 'completed', 'rejected'));
