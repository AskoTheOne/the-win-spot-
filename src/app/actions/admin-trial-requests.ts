// src/app/actions/admin-trial-requests.ts
"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/admin";
import { PLAN_CONFIG, calculateEndDate } from "@/lib/plan-config";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

export interface TrialRequest {
  id: number;
  user_id: string | null;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  business_name: string | null;
  city: string | null;
  business_type: string | null;
  challenges: string[] | null;
  status: "pending" | "contacted" | "converted" | "rejected" | "auto_approved" | "approved";
  requested_at: string;
  created_at?: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
  admin_notes: string | null;
}

/**
 * Fetch all trial requests (pending first, then most recent)
 */
export async function getAllTrialRequests(): Promise<{
  success: boolean;
  requests?: TrialRequest[];
  error?: string;
}> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const { data, error } = await supabaseAdmin
      .from("trial_requests")
      .select("*")
      .order("status", { ascending: true }) // 'pending' sorts before others alphabetically? No — explicit:
      .order("requested_at", { ascending: false });

    if (error) throw new Error(error.message);

    // Re-sort so pending is at top regardless of alpha order
    const sorted = (data || []).sort((a, b) => {
      if (a.status === "pending" && b.status !== "pending") return -1;
      if (a.status !== "pending" && b.status === "pending") return 1;
      return new Date(b.requested_at).getTime() - new Date(a.requested_at).getTime();
    });

    return { success: true, requests: sorted as TrialRequest[] };
  } catch (error: any) {
    console.error("[Admin Trial] Fetch failed:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Approve a pending trial request — grants 7-day trial to the user
 */
export async function approveTrialRequest(
  requestId: number,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    // 1. Load the request
    const { data: request, error: fetchError } = await supabaseAdmin
      .from("trial_requests")
      .select("*")
      .eq("id", requestId)
      .single();

    if (fetchError || !request) {
      return { success: false, error: "Request not found" };
    }

    if (request.status !== "pending") {
      return { success: false, error: `Request is already ${request.status}` };
    }

    // 2. Grant trial on the user's profile
    const trialConfig = PLAN_CONFIG.trial;
    const newEndDate = calculateEndDate("trial");

    const { error: profileError } = await supabaseAdmin
      .from("profiles")
      .update({
        plan_type: "trial",
        subscription_status: "active",
        current_period_end: newEndDate.toISOString(),
        campaign_limit: trialConfig.campaignLimit,
        flyer_credits: trialConfig.flyerCredits,
      })
      .eq("id", request.user_id);

    if (profileError) throw new Error(profileError.message);

    // 3. Mark request as approved
    const { error: updateError } = await supabaseAdmin
      .from("trial_requests")
      .update({
        status: "approved",
        reviewed_at: new Date().toISOString(),
        reviewed_by: auth.userId,
        admin_notes: notes ?? null,
      })
      .eq("id", requestId);

    if (updateError) throw new Error(updateError.message);

    revalidatePath("/admin");
    return { success: true };
  } catch (error: any) {
    console.error("[Admin Trial] Approve failed:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Reject a pending trial request
 */
export async function rejectTrialRequest(
  requestId: number,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const { data: request, error: fetchError } = await supabaseAdmin
      .from("trial_requests")
      .select("status")
      .eq("id", requestId)
      .single();

    if (fetchError || !request) {
      return { success: false, error: "Request not found" };
    }

    if (request.status !== "pending") {
      return { success: false, error: `Request is already ${request.status}` };
    }

    const { error: updateError } = await supabaseAdmin
      .from("trial_requests")
      .update({
        status: "rejected",
        reviewed_at: new Date().toISOString(),
        reviewed_by: auth.userId,
        admin_notes: notes ?? null,
      })
      .eq("id", requestId);

    if (updateError) throw new Error(updateError.message);

    revalidatePath("/admin");
    return { success: true };
  } catch (error: any) {
    console.error("[Admin Trial] Reject failed:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Update the status of a trial request inline
 */
export async function updateTrialRequestStatus(
  requestId: number,
  newStatus: TrialRequest["status"]
): Promise<{ success: boolean; error?: string }> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const { error: updateError } = await supabaseAdmin
      .from("trial_requests")
      .update({
        status: newStatus,
        reviewed_at: new Date().toISOString(),
        reviewed_by: auth.userId,
      })
      .eq("id", requestId);

    if (updateError) throw new Error(updateError.message);

    revalidatePath("/admin/trial-requests");
    return { success: true };
  } catch (error: any) {
    console.error("[Admin Trial] Update status failed:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Get count of pending requests (for showing a badge in admin nav)
 */
export async function getPendingTrialRequestsCount(): Promise<number> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return 0;

  try {
    const { count } = await supabaseAdmin
      .from("trial_requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending");

    return count || 0;
  } catch {
    return 0;
  }
}