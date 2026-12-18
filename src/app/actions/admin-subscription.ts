// src/app/actions/admin-subscription.ts
"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import {
  PLAN_CONFIG,
  calculateEndDate,
  requireAdminAction,
  type PlanType,
} from "@/lib/admin";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { autoRefreshToken: false, persistSession: false },
  }
);

/**
 * Renew a user's subscription (extend from current end or from now)
 */
export async function renewSubscription(
  userId: string,
  planType: PlanType
): Promise<{ success: boolean; message?: string; error?: string }> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const config = PLAN_CONFIG[planType];

    // Get current profile to check if we should extend or start fresh
    const { data: profile, error: fetchError } = await supabaseAdmin
      .from("profiles")
      .select("current_period_end, subscription_status")
      .eq("id", userId)
      .single();

    if (fetchError || !profile) throw new Error("User profile not found");

    // If subscription is still active, extend from current end date
    // If expired/paused, start from now
    const currentEnd = profile.current_period_end
      ? new Date(profile.current_period_end)
      : undefined;
    const isCurrentlyActive =
      profile.subscription_status === "active" &&
      currentEnd &&
      currentEnd > new Date();

    const newEndDate = calculateEndDate(
      planType,
      isCurrentlyActive ? currentEnd : undefined
    );

    const { error: updateError } = await supabaseAdmin
      .from("profiles")
      .update({
        plan_type: planType,
        subscription_status: "active",
        current_period_end: newEndDate.toISOString(),
        campaign_limit: config.campaignLimit,
        flyer_credits: config.flyerCredits,
      })
      .eq("id", userId);

    if (updateError) throw new Error(updateError.message);

    revalidatePath("/admin");
    return {
      success: true,
      message: `Subscription renewed: ${config.label} until ${newEndDate.toLocaleDateString()}`,
    };
  } catch (error: any) {
    console.error("Renew Subscription Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Update a user's plan without changing end date
 * Useful for upgrading/downgrading mid-cycle
 */
export async function updateUserPlan(
  userId: string,
  planType: PlanType
): Promise<{ success: boolean; message?: string; error?: string }> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const config = PLAN_CONFIG[planType];

    const { error } = await supabaseAdmin
      .from("profiles")
      .update({
        plan_type: planType,
        campaign_limit: config.campaignLimit,
        flyer_credits: config.flyerCredits,
      })
      .eq("id", userId);

    if (error) throw new Error(error.message);

    revalidatePath("/admin");
    return {
      success: true,
      message: `Plan updated to ${config.label}`,
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Set custom subscription end date
 */
export async function setSubscriptionEndDate(
  userId: string,
  endDate: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const parsedDate = new Date(endDate);
    if (isNaN(parsedDate.getTime())) throw new Error("Invalid date");

    const now = new Date();
    const willPause = parsedDate <= now;

    const { error } = await supabaseAdmin
      .from("profiles")
      .update({
        current_period_end: parsedDate.toISOString(),
        subscription_status: willPause ? "paused" : "active",
      })
      .eq("id", userId);

    if (error) throw new Error(error.message);

    revalidatePath("/admin");
    return {
      success: true,
      message: willPause
        ? `End date is in the past — subscription has been paused. (Set to ${parsedDate.toLocaleDateString()})`
        : `Subscription end date set to ${parsedDate.toLocaleDateString()}`,
    };
  } catch (error: any) {
    console.error("[setSubscriptionEndDate] Error:", error);
    return { success: false, error: "Failed to update subscription end date" };
  }
}

/**
 * Add flyer credits to a user
 */
export async function addFlyerCredits(
  userId: string,
  amount: number
): Promise<{ success: boolean; error?: string }> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    // Get current credits
    const { data: profile, error: fetchError } = await supabaseAdmin
      .from("profiles")
      .select("flyer_credits")
      .eq("id", userId)
      .single();

    if (fetchError) throw new Error(fetchError.message);

    const newCredits = (profile?.flyer_credits || 0) + amount;

    const { error } = await supabaseAdmin
      .from("profiles")
      .update({ flyer_credits: newCredits })
      .eq("id", userId);

    if (error) throw new Error(error.message);

    revalidatePath("/admin");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}