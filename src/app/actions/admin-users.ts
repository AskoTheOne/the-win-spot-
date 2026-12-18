// src/app/actions/admin-users.ts
"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { PLAN_CONFIG, requireAdminAction, type PlanType } from "@/lib/admin";
import crypto from "crypto";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { autoRefreshToken: false, persistSession: false },
  }
);

export interface AdminUser {
  id: string;
  business_name?: string;
  plan_type: string;
  subscription_status: string;
  current_period_end: string;
  created_at: string;
  email?: string;
  campaigns?: { count: number }[];
  campaign_limit?: number;
  flyer_credits?: number;
  role?: string;
}

/**
 * Fetch all users with their profiles
 * Filters out super_admin users from the list
 */
export async function getAllUsers() {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const { data: profiles, error: dbError } = await supabaseAdmin
      .from("profiles")
      .select("*, campaigns(count)")
      .order("created_at", { ascending: false });

    if (dbError) throw new Error(dbError.message);

    const {
      data: { users },
      error: authError,
    } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 1000,
    });

    if (authError) throw new Error(authError.message);

    // Filter out super_admin users by ROLE, not email
    const combinedUsers = profiles
      .map((profile) => {
        const authUser = users.find((u) => u.id === profile.id);
        return {
          ...profile,
          email: authUser?.email || "Unknown Email",
          created_at: authUser?.created_at || profile.created_at,
        };
      })
      .filter((user) => user.role !== "super_admin");

    return { success: true, users: combinedUsers as AdminUser[] };
  } catch (error: any) {
    console.error("Fetch Users Error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Toggle user subscription status (active <-> paused)
 */
export async function toggleUserStatus(
  userId: string,
  currentStatus: string
) {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const newStatus = currentStatus === "active" ? "paused" : "active";

    const { error } = await supabaseAdmin
      .from("profiles")
      .update({ subscription_status: newStatus })
      .eq("id", userId);

    if (error) throw new Error(error.message);

    // When pausing, also pause active campaigns
    if (newStatus === "paused") {
      const { error: campaignError } = await supabaseAdmin
        .from("campaigns")
        .update({ status: "paused" })
        .eq("user_id", userId)
        .eq("status", "active");

      if (campaignError) {
        console.error(
          "Failed to pause user campaigns:",
          campaignError.message
        );
      }
    }

    revalidatePath("/admin");
    return { success: true, message: `User status updated to ${newStatus}` };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Delete a user completely (Auth + DB Cascade)
 */
export async function deleteUser(userId: string) {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    // Pause campaigns first
    await supabaseAdmin
      .from("campaigns")
      .update({ status: "paused" })
      .eq("user_id", userId)
      .eq("status", "active");

    const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);
    if (error) throw new Error(error.message);

    revalidatePath("/admin");
    return { success: true, message: "User deleted successfully" };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Force reset a user's password
 */
export async function resetUserPassword(userId: string) {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    const newPassword = generatePassword(8);

    const { error } = await supabaseAdmin.auth.admin.updateUserById(userId, {
      password: newPassword,
    });

    if (error) throw new Error(error.message);

    return { success: true, newPassword };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

function generatePassword(length = 12): string {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let retVal = "";
  for (let i = 0, n = charset.length; i < length; ++i) {
    retVal += charset.charAt(crypto.randomInt(n));
  }
  return retVal;
}