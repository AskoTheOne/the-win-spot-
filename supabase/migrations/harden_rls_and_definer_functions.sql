-- Hardening migration — run in Supabase SQL editor
--
-- Closes three remaining gaps after the initial RLS lockdown:
--   1. `leads` INSERT was unrestricted — any anon could insert rows with
--      arbitrary campaign_id, redemption_code, is_redeemed=true, etc.
--   2. `plays` INSERT was unrestricted — anon could spam fake plays for
--      non-existent or paused campaigns.
--   3. `increment_views` SECURITY DEFINER function ran without an active-
--      campaign check, letting any client bump any campaign's views.

BEGIN;

-- ── leads INSERT: only for active campaigns, and client cannot pre-set
--    server-only fields (redemption_code, is_redeemed, redeemed_by) ─────
DROP POLICY IF EXISTS "Anyone can insert leads" ON public.leads;

CREATE POLICY "anon_insert_leads_for_active_campaigns"
  ON public.leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    campaign_id IN (SELECT id FROM public.campaigns WHERE status = 'active')
    AND redemption_code IS NULL
    AND is_redeemed = false
    AND redeemed_by IS NULL
    AND redeemed_at IS NULL
  );
-- Note: server actions use service_role which bypasses RLS, so they can
-- still write the redemption_code/is_redeemed fields when issuing prizes.

-- ── plays INSERT: only for active campaigns ──────────────────────────
DROP POLICY IF EXISTS "Public Insert Plays" ON public.plays;

CREATE POLICY "anon_insert_plays_for_active_campaigns"
  ON public.plays FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    campaign_id IN (SELECT id FROM public.campaigns WHERE status = 'active')
  );

-- ── increment_views: only count views on active campaigns ────────────
CREATE OR REPLACE FUNCTION public.increment_views(campaign_uuid uuid)
RETURNS VOID AS $$
BEGIN
  UPDATE public.campaigns
  SET views_count = COALESCE(views_count, 0) + 1
  WHERE id = campaign_uuid
    AND status = 'active';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMIT;
