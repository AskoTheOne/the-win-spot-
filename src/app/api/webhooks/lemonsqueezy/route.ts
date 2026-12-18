// src/app/api/webhooks/lemonsqueezy/route.ts
// Lemon Squeezy webhook handler — auto-activates subscriptions and logs events
//
// Setup in Lemon Squeezy dashboard:
// 1. Go to Settings → Webhooks → Add Endpoint
// 2. URL: https://www.thewinspot.com/api/webhooks/lemonsqueezy
// 3. Events to listen for:
//    - order_created
//    - subscription_created
//    - subscription_updated
//    - subscription_cancelled
//    - subscription_resumed
//    - subscription_expired
//    - subscription_payment_success
//    - subscription_payment_failed
// 4. Copy the "Signing Secret" → add to your .env as LEMONSQUEEZY_WEBHOOK_SECRET

import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";
import { variantToPlan, PLAN_TO_VARIANT } from "@/lib/lemonsqueezy";
import { PLAN_CONFIG, calculateEndDate, type PlanType, type PaidPlanType } from "@/lib/plan-config";

export const runtime = "nodejs";

// Use service role — webhooks are server-to-server, no user session
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

// ─── Signature verification ────────────────────────────────────────
function verifyWebhookSignature(
  payload: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature) return false;

  const hmac = crypto.createHmac("sha256", secret);
  const digest = hmac.update(payload).digest("hex");

  const sigBuf = Buffer.from(signature, "utf8");
  const digestBuf = Buffer.from(digest, "utf8");

  // timingSafeEqual throws on length mismatch — short-circuit first
  if (sigBuf.length !== digestBuf.length) return false;

  return crypto.timingSafeEqual(sigBuf, digestBuf);
}

// ─── Extract custom user_id from webhook payload ────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractUserId(body: any): string | null {
  // Lemon Squeezy sends custom data under meta.custom_data
  return (
    body?.meta?.custom_data?.user_id ??
    body?.data?.attributes?.custom_data?.user_id ??
    null
  );
}

// ─── Extract key fields from webhook ────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractEventData(body: any) {
  const attrs = body?.data?.attributes ?? {};
  const meta = body?.meta ?? {};

  return {
    eventType: meta.event_name as string,
    orderId: String(attrs.order_id ?? attrs.id ?? ""),
    subscriptionId: String(attrs.subscription_id ?? attrs.id ?? ""),
    customerId: String(attrs.customer_id ?? ""),
    customerEmail: String(attrs.user_email ?? ""),
    variantId: String(attrs.variant_id ?? attrs.first_subscription_item?.variant_id ?? ""),
    amount: attrs.total ?? attrs.subtotal ?? 0,           // in cents
    currency: attrs.currency ?? "USD",
    status: attrs.status as string | undefined,
  };
}

// ─── Main handler ────────────────────────────────────────────────────
export async function POST(req: Request) {
  try {
    const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
    if (!secret) {
      console.error("[LS Webhook] LEMONSQUEEZY_WEBHOOK_SECRET not set");
      return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
    }

    // Read raw body for signature verification
    const rawBody = await req.text();
    const signature = req.headers.get("x-signature");

    if (!verifyWebhookSignature(rawBody, signature, secret)) {
      console.error("[LS Webhook] Invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const body = JSON.parse(rawBody);
    const userId = extractUserId(body);
    const event = extractEventData(body);

    console.log(`[LS Webhook] Event: ${event.eventType} | User: ${userId ?? "unknown"} | Order: ${event.orderId}`);

    // Resolve plan type from variant
    const planType = variantToPlan(event.variantId);

    // ── 1. Log the event (idempotent — unique index on order_id+event_type) ─
    // If the insert fails with code 23505 (unique_violation), LS retried a
    // webhook we already processed. Return 200 without re-applying side
    // effects to avoid double-extending current_period_end.
    const insertResult = await supabaseAdmin.from("subscription_events").insert({
      user_id: userId,
      event_type: event.eventType,
      lemon_order_id: event.orderId,
      lemon_subscription_id: event.subscriptionId,
      lemon_customer_id: event.customerId,
      lemon_customer_email: event.customerEmail,
      plan_type: planType ?? null,
      variant_id: event.variantId,
      amount: event.amount,
      currency: event.currency,
      payload: body,
    });

    if (insertResult.error?.code === "23505") {
      console.log(`[LS Webhook] Duplicate event ignored: ${event.eventType} / ${event.orderId}`);
      return NextResponse.json({ received: true, duplicate: true });
    }

    // ── 2. Auto-activate / update subscription on profiles ──────────
    if (userId) {
      const attrs = body?.data?.attributes ?? {};
      // LemonSqueezy populates `card_brand` for card payments. Anything else
      // (manual wire, ACH, etc.) lacks a card_brand and is treated as bank transfer.
      // This is more reliable than substring-matching brand names.
      const hasCardBrand = !!attrs.card_brand;
      const resolvedPaymentMethod = hasCardBrand ? "card" : "bank_transfer";

      switch (event.eventType) {
        case "order_created":
        case "subscription_created":
        case "subscription_resumed": {
          if (planType) {
            await activateSubscription(userId, planType, event.customerId, resolvedPaymentMethod);
          } else {
            console.warn(`[LS Webhook] Unknown variant ${event.variantId} — logged but not activated`);
          }
          break;
        }

        case "subscription_payment_success": {
          if (planType) {
            await activateSubscription(userId, planType, event.customerId, resolvedPaymentMethod);
            await applyPendingPlanChange(userId, event.subscriptionId);
          } else {
            console.warn(`[LS Webhook] Unknown variant ${event.variantId} — logged but not activated`);
          }
          break;
        }

        case "subscription_cancelled":
        case "subscription_expired": {
          await pauseSubscription(userId);
          break;
        }

        case "subscription_updated": {
          // Could be a plan change — re-activate with new plan if variant changed
          if (planType) {
            await activateSubscription(userId, planType, event.customerId, resolvedPaymentMethod);
          }
          break;
        }

        case "subscription_payment_failed": {
          // Log only — don't immediately pause (Lemon Squeezy retries)
          console.warn(`[LS Webhook] Payment failed for user ${userId}`);
          break;
        }

        default:
          console.log(`[LS Webhook] Unhandled event type: ${event.eventType}`);
      }
    } else {
      console.warn(`[LS Webhook] No user_id in custom data — event logged but user not updated`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[LS Webhook] Error:", error);
    // Always return 200 to Lemon Squeezy to prevent retries on our bugs
    // The error is logged, we can investigate from subscription_events + server logs
    return NextResponse.json({ received: true }, { status: 200 });
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────

async function activateSubscription(userId: string, planType: PlanType, customerId?: string, paymentMethod: string = "card") {
  const config = PLAN_CONFIG[planType];

  // Check current profile to decide extend vs. start fresh
  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("current_period_end, subscription_status")
    .eq("id", userId)
    .single();

  const currentEnd = profile?.current_period_end
    ? new Date(profile.current_period_end)
    : undefined;
  const isCurrentlyActive =
    profile?.subscription_status === "active" &&
    currentEnd &&
    currentEnd > new Date();

  const newEndDate = calculateEndDate(
    planType,
    isCurrentlyActive ? currentEnd : undefined
  );

  const { error } = await supabaseAdmin
    .from("profiles")
    .update({
      plan_type: planType,
      subscription_status: "active",
      current_period_end: newEndDate.toISOString(),
      campaign_limit: config.campaignLimit,
      flyer_credits: config.flyerCredits,
      lemonsqueezy_customer_id: customerId,
      payment_method: paymentMethod,
    })
    .eq("id", userId);

  if (error) {
    console.error(`[LS Webhook] Failed to activate user ${userId}:`, error);
  } else {
    console.log(`[LS Webhook] Activated ${planType} for user ${userId} until ${newEndDate.toISOString()}`);
  }
}

async function pauseSubscription(userId: string) {
  // Also clear pending_plan_type so a scheduled upgrade doesn't fire on a
  // subscription that was just cancelled/expired.
  const { error } = await supabaseAdmin
    .from("profiles")
    .update({ subscription_status: "paused", pending_plan_type: null })
    .eq("id", userId);

  if (error) {
    console.error(`[LS Webhook] Failed to pause user ${userId}:`, error);
  } else {
    console.log(`[LS Webhook] Paused subscription for user ${userId}`);
  }
}

async function applyPendingPlanChange(userId: string, subscriptionId: string) {
  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("pending_plan_type")
    .eq("id", userId)
    .single();

  if (!profile || !profile.pending_plan_type || profile.pending_plan_type === "none") {
    return;
  }

  const pendingPlan = profile.pending_plan_type as PaidPlanType;
  const config = PLAN_CONFIG[pendingPlan];
  const newVariantId = PLAN_TO_VARIANT[pendingPlan];
  
  if (!newVariantId) return;

  const lsApiKey = process.env.LEMONSQUEEZY_API_KEY;
  if (!lsApiKey) return;

  console.log(`[LS Webhook] Applying pending plan upgrade/downgrade for user ${userId} to ${pendingPlan}`);

  try {
    const updateRes = await fetch(`https://api.lemonsqueezy.com/v1/subscriptions/${subscriptionId}`, {
      method: "PATCH",
      headers: {
        "Accept": "application/vnd.api+json",
        "Content-Type": "application/vnd.api+json",
        "Authorization": `Bearer ${lsApiKey}`,
      },
      body: JSON.stringify({
        data: {
          type: "subscriptions",
          id: subscriptionId,
          attributes: {
            variant_id: parseInt(newVariantId, 10)
          }
        }
      })
    });

    if (updateRes.ok) {
      await supabaseAdmin
        .from("profiles")
        .update({
          plan_type: pendingPlan,
          pending_plan_type: null,
          campaign_limit: config.campaignLimit,
          flyer_credits: config.flyerCredits,
        })
        .eq("id", userId);
      console.log(`[LS Webhook] Successfully upgraded user ${userId} to ${pendingPlan} on LemonSqueezy renewal.`);
    } else {
      console.error(`[LS Webhook] Failed to update subscription on LS API:`, await updateRes.text());
    }
  } catch (err) {
    console.error(`[LS Webhook] Error applying pending plan change:`, err);
  }
}