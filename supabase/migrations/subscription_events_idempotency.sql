-- Idempotency for LemonSqueezy webhook events
--
-- LemonSqueezy retries webhooks if our endpoint times out or errors.
-- Without a uniqueness constraint, a retry causes activateSubscription()
-- to run twice → current_period_end gets extended twice → user gets
-- free time.
--
-- Strategy: declare a unique key on the combination of
-- (lemon_order_id, event_type). If we see the same event again we'll
-- get a duplicate-key error on insert, and the webhook handler can
-- treat that as "already processed" and return 200 without re-applying.

BEGIN;

-- Some events may legitimately share an order_id with different event
-- types (e.g. order_created then subscription_created), so we key on
-- both columns together. NULL order_ids are deduplicated by event_type
-- via the partial unique index below.

CREATE UNIQUE INDEX IF NOT EXISTS subscription_events_dedup_idx
  ON public.subscription_events (lemon_order_id, event_type)
  WHERE lemon_order_id IS NOT NULL AND lemon_order_id <> '';

-- For events without an order_id (rare), fall back to subscription_id.
CREATE UNIQUE INDEX IF NOT EXISTS subscription_events_dedup_sub_idx
  ON public.subscription_events (lemon_subscription_id, event_type)
  WHERE (lemon_order_id IS NULL OR lemon_order_id = '')
    AND lemon_subscription_id IS NOT NULL
    AND lemon_subscription_id <> '';

COMMIT;
