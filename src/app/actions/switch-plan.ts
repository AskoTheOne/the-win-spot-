"use server";

import { createClient } from "@/lib/supabase/server";
import { type PaidPlanType, PLAN_CONFIG } from "@/lib/plan-config";

export async function switchPlan(newPlanType: PaidPlanType) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !user.email) {
    return { success: false, error: "Not authenticated" };
  }

  // 1. Fetch user profile to ensure they have an active plan and get subscription ID
  let profile = null;
  const resWithPaymentMethod = await supabase
    .from("profiles")
    .select("plan_type, subscription_status, lemonsqueezy_customer_id, payment_method")
    .eq("id", user.id)
    .single();

  if (resWithPaymentMethod.error) {
    console.warn("[switchPlan] Could not fetch profile with payment_method, trying without...", resWithPaymentMethod.error);
    const resWithoutPaymentMethod = await supabase
      .from("profiles")
      .select("plan_type, subscription_status, lemonsqueezy_customer_id")
      .eq("id", user.id)
      .single();

    if (resWithoutPaymentMethod.error || !resWithoutPaymentMethod.data) {
      return { success: false, error: "Profile not found" };
    }
    profile = { ...resWithoutPaymentMethod.data, payment_method: "card" };
  } else {
    profile = resWithPaymentMethod.data;
  }

  const paymentMethod = profile.payment_method || "card";

  if (profile.plan_type === "none" || profile.subscription_status === "inactive" || profile.plan_type === "trial") {
    return { success: false, error: "You do not have an active paid subscription to switch from. Please subscribe directly." };
  }

  // If user paid via bank transfer, bypass Lemon Squeezy API calls entirely
  if (paymentMethod === "bank_transfer") {
    const newPlanConfig = PLAN_CONFIG[newPlanType];
    if (!newPlanConfig) {
      return { success: false, error: "Invalid plan variant." };
    }

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        plan_type: newPlanType,
        campaign_limit: newPlanConfig.campaignLimit,
        flyer_credits: newPlanConfig.flyerCredits,
      })
      .eq("id", user.id);

    if (updateError) {
      console.error("Profile update error for bank transfer plan switch:", updateError);
      return { success: false, error: "Failed to update plan in database." };
    }

    return { 
      success: true, 
      isBankTransfer: true,
      message: "Your plan has been updated. Since you paid via bank transfer, please contact support if you need a refund or proration."
    };
  }

  // If user paid via card, schedule the upgrade in our database instead of immediate API change
  try {
    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        pending_plan_type: newPlanType
      })
      .eq("id", user.id);

    if (updateError) {
      console.error("Profile update error for pending plan switch:", updateError);
      return { success: false, error: "Failed to schedule plan change." };
    }

    return {
      success: true,
      isScheduled: true,
      message: "Your plan upgrade is scheduled for your next renewal. If you need it immediately, contact support to activate it ASAP!"
    };
  } catch (err) {
    console.error("Error in switchPlan scheduling:", err);
    return { success: false, error: err instanceof Error ? err.message : "An unexpected error occurred." };
  }
}
