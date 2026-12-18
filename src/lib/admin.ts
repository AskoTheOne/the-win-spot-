// src/lib/admin.ts
// Central admin role utilities — replaces ALL hardcoded email checks
// Import this everywhere instead of comparing emails

import { SupabaseClient } from "@supabase/supabase-js";

export const ADMIN_ROLES = ["super_admin"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

/**
 * Check if a profile has admin privileges
 * Works with any object that has a `role` field
 */
export function isAdmin(profile: { role?: string | null } | null): boolean {
  if (!profile?.role) return false;
  return ADMIN_ROLES.includes(profile.role as AdminRole);
}

/**
 * Server-side: Get the current user's role from the profiles table
 * Use this in server components and server actions
 */
export async function getUserRole(supabase: SupabaseClient): Promise<{
  userId: string;
  role: string;
  isAdmin: boolean;
} | null> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) return null;

  return {
    userId: user.id,
    role: profile.role || "user",
    isAdmin: isAdmin(profile),
  };
}

/**
 * Server-side: Require admin role or redirect
 * Use at the top of admin server components/actions
 * Throws an error if not admin (caller handles redirect)
 */
export async function requireAdmin(supabase: SupabaseClient): Promise<{
  userId: string;
  role: string;
}> {
  const userRole = await getUserRole(supabase);

  if (!userRole) {
    throw new Error("NOT_AUTHENTICATED");
  }

  if (!userRole.isAdmin) {
    throw new Error("NOT_AUTHORIZED");
  }

  return userRole;
}

/**
 * Server action guard: verify the caller is a super_admin.
 *
 * Unlike requireAdmin() which throws for redirect handling in pages,
 * this returns a { success, error } shape suitable for server actions
 * that return result objects to the client.
 *
 * Usage at the top of every admin server action:
 *   const authCheck = await requireAdminAction();
 *   if (!authCheck.authorized) return { success: false, error: authCheck.error };
 */
export async function requireAdminAction(): Promise<
  | { authorized: true; userId: string }
  | { authorized: false; error: string }
> {
  // Dynamic import to avoid circular deps — server.ts is only used server-side
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();

  const userRole = await getUserRole(supabase);

  if (!userRole) {
    return { authorized: false, error: "Not authenticated" };
  }

  if (!userRole.isAdmin) {
    return { authorized: false, error: "Not authorized" };
  }

  return { authorized: true, userId: userRole.userId };
}

// ─── Plan configuration ──────────────────────────────────────────
export * from "./plan-config";