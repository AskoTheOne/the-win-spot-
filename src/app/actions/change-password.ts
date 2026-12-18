// src/app/actions/change-password.ts
"use server";

import { createClient } from "@/lib/supabase/server";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";

const CHANGE_PW_MAX = 5;
const CHANGE_PW_WINDOW = 15 * 60 * 1000; // 15 minutes

export interface ChangePasswordResult {
  success: boolean;
  error?: string;
}

export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<ChangePasswordResult> {
  // 1. Rate limit
  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    "unknown";

  const limit = await rateLimit("change-password", ip, CHANGE_PW_MAX, CHANGE_PW_WINDOW);
  if (!limit.allowed) {
    return {
      success: false,
      error: `Too many attempts. Try again in ${limit.retryAfterSeconds} seconds.`,
    };
  }

  // 2. Validate inputs
  if (!currentPassword || !newPassword) {
    return { success: false, error: "Both fields are required." };
  }

  if (newPassword.length < 6) {
    return { success: false, error: "New password must be at least 6 characters." };
  }

  if (currentPassword === newPassword) {
    return { success: false, error: "New password must be different from current password." };
  }

  // 3. Get current session
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || !user.email) {
    return { success: false, error: "Not authenticated." };
  }

  // 4. Verify current password server-side
  const { error: verifyError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });

  if (verifyError) {
    return { success: false, error: "Current password is incorrect." };
  }

  // 5. Update to new password
  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (updateError) {
    return { success: false, error: updateError.message };
  }

  return { success: true };
}