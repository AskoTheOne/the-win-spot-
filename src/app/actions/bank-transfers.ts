// src/app/actions/bank-transfers.ts
"use server";

import { createClient as createServerClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireAdminAction } from "@/lib/admin";
import { PLAN_CONFIG, calculateEndDate, type PlanType, type PaidPlanType } from "@/lib/plan-config";
import { revalidatePath } from "next/cache";

const PAID_PLAN_TYPES = [
  "starter_monthly",
  "starter_yearly",
  "growth_monthly",
  "growth_yearly",
  "business_monthly",
  "business_yearly",
] as const satisfies readonly PaidPlanType[];

const BankTransferRequestSchema = z.object({
  planType: z.enum(PAID_PLAN_TYPES),
  amount: z.number().positive().max(100000), // sanity cap; LS plans are < 5000 MAD
  bankName: z.string().trim().min(2).max(100),
  referenceCode: z.string().trim().min(4).max(50),
  receiptUrl: z.string().url().max(2048),
});

const supabaseAdmin = createAdminClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { autoRefreshToken: false, persistSession: false },
  }
);

export interface BankTransferRequest {
  id: string;
  user_id: string;
  plan_type: string;
  amount: number;
  bank_name: string;
  reference_code: string;
  receipt_url: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
  reviewed_at: string | null;
  profiles?: {
    business_name: string | null;
    email: string | null;
    role: string | null;
  };
}

/**
 * User action: Submit a bank transfer payment request
 */
export async function createBankTransferRequest(data: {
  planType: string;
  amount: number;
  bankName: string;
  referenceCode: string;
  receiptUrl: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { success: false, error: "Not authenticated" };
    }

    const parsed = BankTransferRequestSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid bank transfer data",
      };
    }
    const validData = parsed.data;

    const { error } = await supabaseAdmin
      .from("bank_transfer_requests")
      .insert({
        user_id: user.id,
        plan_type: validData.planType,
        amount: validData.amount,
        bank_name: validData.bankName,
        reference_code: validData.referenceCode,
        receipt_url: validData.receiptUrl,
        status: "pending",
      });

    if (error) {
      console.error("[createBankTransferRequest] Error inserting request:", error);
      return { success: false, error: error.message };
    }

    // Fetch profile to see if they need immediate trial access
    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("subscription_status, plan_type")
      .eq("id", user.id)
      .single();

    // If they don't have an active subscription, auto-grant a 7-day trial immediately so they can enter the dashboard
    if (profile && profile.subscription_status !== "active") {
      const trialConfig = PLAN_CONFIG.trial;
      const trialEndDate = calculateEndDate("trial");
      
      const { error: profileUpdateError } = await supabaseAdmin
        .from("profiles")
        .update({
          plan_type: "trial",
          subscription_status: "active",
          current_period_end: trialEndDate.toISOString(),
          campaign_limit: trialConfig.campaignLimit,
          flyer_credits: trialConfig.flyerCredits,
        })
        .eq("id", user.id);

      if (profileUpdateError) {
        console.error("[createBankTransferRequest] Error granting temporary trial:", profileUpdateError);
      }
    }

    return { success: true };
  } catch (err) {
    console.error("[createBankTransferRequest] Unexpected error:", err);
    return { success: false, error: err instanceof Error ? err.message : "An unexpected error occurred." };
  }
}

/**
 * Admin action: Fetch all bank transfer requests
 */
export async function getAllBankTransfers(): Promise<{
  success: boolean;
  requests?: BankTransferRequest[];
  error?: string;
}> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const { data, error } = await supabaseAdmin
      .from("bank_transfer_requests")
      .select(`
        *,
        profiles:user_id (
          business_name,
          role
        )
      `)
      .order("created_at", { ascending: false });

    if (error) throw error;

    // Fetch email manually for safety or rely on public profiles if extended
    // Let's also fetch user emails from auth list if needed, or query them.
    // For now, since profiles has user_id, we will map profile business_name.
    // Let's query auth metadata or profiles.
    
    // Profiles table does not store email by default, but we can query it or fallback.
    // To display user email, let's grab it by querying auth.users or profiles if it maps.
    // Since we're using supabaseAdmin, we can fetch all users or look them up.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const requests = await Promise.all((data || []).map(async (item: any) => {
      let email = "—";
      try {
        const { data: userData } = await supabaseAdmin.auth.admin.getUserById(item.user_id);
        if (userData?.user) {
          email = userData.user.email || "—";
        }
      } catch (e) {
        console.error("Failed to fetch email for user:", item.user_id, e);
      }

      return {
        ...item,
        profiles: {
          business_name: item.profiles?.business_name || "—",
          email: email,
          role: item.profiles?.role || "user"
        }
      };
    }));

    return { success: true, requests };
  } catch (err) {
    console.error("[getAllBankTransfers] Error:", err);
    return { success: false, error: err instanceof Error ? err.message : "An unexpected error occurred." };
  }
}

/**
 * Admin action: Get pending count
 */
export async function getPendingBankTransfersCount(): Promise<number> {
  try {
    const { count, error } = await supabaseAdmin
      .from("bank_transfer_requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending");

    if (error) throw error;
    return count || 0;
  } catch (err) {
    console.error("[getPendingBankTransfersCount] Error:", err);
    return 0;
  }
}

/**
 * Admin action: Approve a bank transfer request
 * 1. Set status to 'approved'
 * 2. Fetch the plan details from PLAN_CONFIG
 * 3. Update the user's profile with plan limits, status 'active', and extend end date
 */
export async function approveBankTransfer(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    // 1. Fetch request details
    const { data: request, error: fetchReqError } = await supabaseAdmin
      .from("bank_transfer_requests")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchReqError || !request) {
      return { success: false, error: "Payment request not found" };
    }

    if (request.status !== "pending") {
      return { success: false, error: `Request is already ${request.status}` };
    }

    const planType = request.plan_type as PlanType;
    const config = PLAN_CONFIG[planType];

    if (!config) {
      return { success: false, error: `Invalid plan type: ${planType}` };
    }

    // 2. Fetch user's current subscription end date to extend if active
    const { data: profile, error: fetchProfileError } = await supabaseAdmin
      .from("profiles")
      .select("current_period_end, subscription_status")
      .eq("id", request.user_id)
      .single();

    if (fetchProfileError || !profile) {
      return { success: false, error: "User profile not found" };
    }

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

    // 3. Mark request approved FIRST. If this fails, the user has not been
    // activated yet — safe to retry. If we did profile first and request
    // second, a step-2 failure would leave the user activated but the
    // request still "pending", causing a duplicate activation on retry.
    const { error: reqUpdateError } = await supabaseAdmin
      .from("bank_transfer_requests")
      .update({
        status: "approved",
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("status", "pending"); // guard: only flip if still pending

    if (reqUpdateError) {
      throw new Error(`Failed to update request status: ${reqUpdateError.message}`);
    }

    // Now activate the user. If this fails, an admin sees a stuck "approved"
    // request with no plan change — they can fix manually via admin tools.
    const { error: profileUpdateError } = await supabaseAdmin
      .from("profiles")
      .update({
        plan_type: planType,
        subscription_status: "active",
        current_period_end: newEndDate.toISOString(),
        campaign_limit: config.campaignLimit,
        flyer_credits: config.flyerCredits,
        payment_method: "bank_transfer",
      })
      .eq("id", request.user_id);

    if (profileUpdateError) {
      // Roll back the request status so an admin can retry.
      await supabaseAdmin
        .from("bank_transfer_requests")
        .update({ status: "pending", reviewed_at: null })
        .eq("id", id);
      throw new Error(`Failed to update profile limits: ${profileUpdateError.message}`);
    }

    revalidatePath("/admin");
    revalidatePath("/admin/bank-transfers");
    return { success: true };
  } catch (err) {
    console.error("[approveBankTransfer] Error:", err);
    return { success: false, error: err instanceof Error ? err.message : "An unexpected error occurred." };
  }
}

/**
 * Admin action: Reject a bank transfer request
 */
export async function rejectBankTransfer(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const { error } = await supabaseAdmin
      .from("bank_transfer_requests")
      .update({
        status: "rejected",
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) throw error;

    revalidatePath("/admin");
    revalidatePath("/admin/bank-transfers");
    return { success: true };
  } catch (err) {
    console.error("[rejectBankTransfer] Error:", err);
    return { success: false, error: err instanceof Error ? err.message : "An unexpected error occurred." };
  }
}
