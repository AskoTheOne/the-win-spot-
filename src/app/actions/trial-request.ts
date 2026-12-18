// src/app/actions/trial-request.ts
"use server";

import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";
import { PLAN_CONFIG, calculateEndDate } from "@/lib/plan-config";

const supabaseAdmin = createAdminClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

// Rate limit: 3 attempts per IP per hour (forgiving — UX matters more than abuse here)
const TRIAL_MAX = 3;
const TRIAL_WINDOW = 60 * 60 * 1000;

export interface TrialRequestResult {
  success: boolean;
  status: "auto_approved" | "pending" | "error";
  message?: string;
  redirectTo?: string;
}

/**
 * User requests a free trial from /choose-plan.
 *
 * Behavior:
 *   - FIRST request from this user  → auto-grant 7-day trial, redirect to dashboard
 *   - SECOND+ request               → mark pending, admin must approve manually
 *   - Always inserts a row in trial_requests for audit + admin notification
 */
export async function requestTrial(): Promise<TrialRequestResult> {
  // 1. Rate limit by IP
  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    "unknown";

  const limit = await rateLimit("trial-request", ip, TRIAL_MAX, TRIAL_WINDOW);
  if (!limit.allowed) {
    return {
      success: false,
      status: "error",
      message: `Too many attempts. Try again in ${limit.retryAfterSeconds} seconds.`,
    };
  }

  // 2. Auth check
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user || !user.email) {
    return {
      success: false,
      status: "error",
      message: "You must be logged in to request a trial.",
    };
  }

  // 3. Load profile (for business name, status check, super_admin bypass)
  const { data: profile, error: profileError } = await supabaseAdmin
    .from("profiles")
    .select("business_name, role, subscription_status, plan_type")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    return {
      success: false,
      status: "error",
      message: "Profile not found. Please contact support.",
    };
  }

  // Don't grant trials to active subscribers — they already have a plan
  if (profile.subscription_status === "active" && profile.role !== "super_admin") {
    return {
      success: false,
      status: "error",
      message: "You already have an active subscription.",
    };
  }

  // 4. Check if this user has requested before
  const { data: priorRequests } = await supabaseAdmin
    .from("trial_requests")
    .select("id, status")
    .eq("user_id", user.id)
    .order("requested_at", { ascending: false })
    .limit(1);

  const hasRequestedBefore = priorRequests && priorRequests.length > 0;

  if (hasRequestedBefore) {
    // ── REPEAT REQUEST ── log as pending, admin must approve

    // Block if there's already a pending request — don't spam the admin
    const lastStatus = priorRequests[0].status;
    if (lastStatus === "pending") {
      return {
        success: true,
        status: "pending",
        message:
          "Your previous trial request is still under review. We'll get back to you soon.",
      };
    }

    const { error: insertError } = await supabaseAdmin
      .from("trial_requests")
      .insert({
        user_id: user.id,
        email: user.email,
        business_name: profile.business_name,
        status: "pending",
      });

    if (insertError) {
      console.error("[Trial Request] Insert failed:", insertError);
      return {
        success: false,
        status: "error",
        message: "Failed to submit request. Please try again.",
      };
    }

    return {
      success: true,
      status: "pending",
      message:
        "Request received! We'll review it and get back to you by email within 24 hours.",
    };
  }

  // ── FIRST REQUEST ── auto-grant 7-day trial
  const trialConfig = PLAN_CONFIG.trial;
  const newEndDate = calculateEndDate("trial");

  // Update profile to active trial
  const { error: profileUpdateError } = await supabaseAdmin
    .from("profiles")
    .update({
      plan_type: "trial",
      subscription_status: "active",
      current_period_end: newEndDate.toISOString(),
      campaign_limit: trialConfig.campaignLimit,
      flyer_credits: trialConfig.flyerCredits,
    })
    .eq("id", user.id);

  if (profileUpdateError) {
    console.error("[Trial Request] Profile update failed:", profileUpdateError);
    return {
      success: false,
      status: "error",
      message: "Failed to activate trial. Please try again.",
    };
  }

  // Log the auto-approval (admin still sees this in their dashboard for visibility)
  const { error: insertError } = await supabaseAdmin
    .from("trial_requests")
    .insert({
      user_id: user.id,
      email: user.email,
      business_name: profile.business_name,
      status: "auto_approved",
      reviewed_at: new Date().toISOString(),
    });

  if (insertError) {
    // Trial was granted, but logging failed. Don't fail the user — just log it.
    console.error("[Trial Request] Audit log insert failed:", insertError);
  }

  return {
    success: true,
    status: "auto_approved",
    message: "Trial activated! Welcome aboard.",
    redirectTo: "/dashboard",
  };
}