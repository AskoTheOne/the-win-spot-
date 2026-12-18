// src/app/actions/admin-flyer-requests.ts
"use server";

import { createClient } from "@supabase/supabase-js";
import { requireAdminAction } from "@/lib/admin";

// Initialize Supabase Admin Client
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

export interface AdminFlyerRequest {
  id: number;
  user_id: string;
  campaign_id: number;
  campaign_name: string;
  logo_url: string | null;
  business_domain: string | null;
  description: string | null;
  final_design_url: string | null;
  status: string;
  created_at: string;
  // Joined from profiles
  business_name?: string;
  user_email?: string;
}

/**
 * Get all flyer requests with user details
 */
export async function getAllFlyerRequests(): Promise<{
  requests: AdminFlyerRequest[];
  error?: string;
}> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { requests: [], error: auth.error };

  try {
    // 1. Fetch all flyer requests
    const { data: requests, error: requestsError } = await supabaseAdmin
      .from("flyer_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (requestsError) throw requestsError;
    if (!requests || requests.length === 0) return { requests: [] };

    // 2. Get unique user IDs
    const userIds = Array.from(new Set(requests.map((r) => r.user_id)));

    // 3. Fetch profiles for those users
    const { data: profiles } = await supabaseAdmin
      .from("profiles")
      .select("id, business_name")
      .in("id", userIds);

    const profileMap = new Map(
      profiles?.map((p) => [p.id, p.business_name]) || []
    );

    // 4. Fetch user emails from auth
    const {
      data: { users },
    } = await supabaseAdmin.auth.admin.listUsers();
    const emailMap = new Map(users?.map((u) => [u.id, u.email]) || []);

    // 5. Merge data
    const enrichedRequests: AdminFlyerRequest[] = requests.map((req) => ({
      ...req,
      business_name: profileMap.get(req.user_id) || "Unknown",
      user_email: emailMap.get(req.user_id) || "Unknown",
    }));

    return { requests: enrichedRequests };
  } catch (error: any) {
    console.error("Failed to fetch flyer requests:", error);
    return { requests: [], error: error.message };
  }
}

/**
 * Update flyer request status
 */
export async function updateFlyerRequestStatus(
  requestId: number,
  status: "pending" | "working_on" | "completed" | "rejected" | "cancelled",
  finalDesignUrl?: string
): Promise<{ success: boolean; error?: string }> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const { error } = await supabaseAdmin
      .from("flyer_requests")
      .update({
        status,
        ...(finalDesignUrl ? { final_design_url: finalDesignUrl } : {}),
      })
      .eq("id", requestId);

    if (error) throw error;
    return { success: true };
  } catch (error: any) {
    console.error("Failed to update request status:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Get count of pending flyer requests
 */
export async function getPendingRequestsCount(): Promise<number> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return 0;

  try {
    const { count, error } = await supabaseAdmin
      .from("flyer_requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending");

    if (error) throw error;
    return count || 0;
  } catch {
    return 0;
  }
}