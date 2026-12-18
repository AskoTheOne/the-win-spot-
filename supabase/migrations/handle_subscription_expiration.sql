-- Function to handle subscription expiration
-- 1. Updates profile status to 'expired'
-- 2. Pauses all campaigns for the user

CREATE OR REPLACE FUNCTION handle_subscription_expiration(target_user_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER -- Runs with privileges of the creator (likely admin/service_role)
AS $$
BEGIN
    -- Update profile status
    UPDATE profiles
    SET subscription_status = 'expired'
    WHERE id = target_user_id;

    -- Pause all active campaigns
    UPDATE campaigns
    SET status = 'paused'
    WHERE user_id = target_user_id
    AND status = 'active';

END;
$$;
