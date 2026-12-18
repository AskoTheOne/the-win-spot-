"use server";

import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";

// Rate limit: 10 redemption attempts per IP per minute
const REDEEM_MAX = 10;
const REDEEM_WINDOW = 60 * 1000;

// Service role client for the atomic update (bypasses RLS)
const supabaseAdmin = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
);

export interface RedemptionResult {
    success: boolean;
    prizeName?: string;
    error?: string;
    alreadyRedeemed?: boolean;
}

export interface RecentRedemption {
    id: number;
    redemption_code: string;
    prize_won: string;
    redeemed_at: string;
    phone: string;
    campaigns: { name: string } | null;
}

/**
 * Verify and redeem a prize code
 * 
 * SECURITY:
 * - Rate limited (10 attempts/min per IP) to prevent brute-force
 * - Atomic UPDATE with WHERE is_redeemed = false to prevent double-redemption race condition
 * - Tenant-isolated: only redeems codes belonging to the current user's campaigns
 */
export async function verifyAndRedeemCode(code: string): Promise<RedemptionResult> {
    try {
        // 1. Rate limit by IP
        const headersList = await headers();
        const ip =
            headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
            headersList.get("x-real-ip") ||
            "unknown";

        const limit = await rateLimit("redeem-code", ip, REDEEM_MAX, REDEEM_WINDOW);
        if (!limit.allowed) {
            return {
                success: false,
                error: `Too many attempts. Please try again in ${limit.retryAfterSeconds} seconds.`,
            };
        }

        // 2. Auth check
        const supabase = await createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return { success: false, error: "Not authenticated" };
        }

        // 3. Normalize code
        const normalizedCode = code.trim().toUpperCase();

        if (!normalizedCode || normalizedCode.length > 20) {
            return { success: false, error: "Please enter a valid code" };
        }

        // 4. Look up the lead + verify it belongs to this user's campaigns
        //    We need the lead ID and current state to perform the atomic update
        const { data: lead, error: queryError } = await supabase
            .from("leads")
            .select(`
                id,
                prize_won,
                is_redeemed,
                redemption_code,
                campaigns!inner(user_id)
            `)
            .eq("redemption_code", normalizedCode)
            .eq("campaigns.user_id", user.id)
            .single();

        if (queryError || !lead) {
            return {
                success: false,
                error: "Invalid code or not associated with your campaigns"
            };
        }

        // 5. Quick check — if already redeemed, return early (no DB write needed)
        if (lead.is_redeemed) {
            return {
                success: false,
                error: "This code has already been redeemed",
                alreadyRedeemed: true
            };
        }

        // 6. ATOMIC redemption: UPDATE only if is_redeemed is still false
        //    This prevents the race condition where two concurrent requests
        //    both see is_redeemed = false and both proceed to redeem.
        //    Using service role to bypass RLS + match on is_redeemed = false.
        const { data: redeemed, error: updateError } = await supabaseAdmin
            .from("leads")
            .update({
                is_redeemed: true,
                redeemed_at: new Date().toISOString(),
                redeemed_by: user.id,
            })
            .eq("id", lead.id)
            .eq("is_redeemed", false) // ← ATOMIC GUARD: only succeeds if still unredeemed
            .select("id, prize_won")
            .maybeSingle();

        if (updateError) {
            console.error("Failed to update redemption status:", updateError);
            return { success: false, error: "Failed to redeem code. Please try again." };
        }

        // If redeemed is null, another request already redeemed it between our SELECT and UPDATE
        if (!redeemed) {
            return {
                success: false,
                error: "This code has already been redeemed",
                alreadyRedeemed: true,
            };
        }

        revalidatePath("/redeem");

        return {
            success: true,
            prizeName: redeemed.prize_won
        };

    } catch (error: any) {
        console.error("Redemption error:", error);
        return { success: false, error: "An unexpected error occurred" };
    }
}

/**
 * Get recent redemptions for the current user's campaigns
 */
export async function getRecentRedemptions(): Promise<RecentRedemption[]> {
    try {
        const supabase = await createClient();

        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return [];
        }

        const { data, error } = await supabase
            .from("leads")
            .select(`
                id,
                redemption_code,
                prize_won,
                redeemed_at,
                phone,
                campaigns!inner(user_id, name)
            `)
            .eq("campaigns.user_id", user.id)
            .eq("is_redeemed", true)
            .order("redeemed_at", { ascending: false })
            .limit(50);

        if (error) {
            console.error("Failed to fetch recent redemptions:", error);
            return [];
        }

        return data as unknown as RecentRedemption[] || [];

    } catch (error) {
        console.error("Error fetching recent redemptions:", error);
        return [];
    }
}

/**
 * Get business name for the current user
 */
export async function getBusinessName(): Promise<string> {
    try {
        const supabase = await createClient();

        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return "Your Business";
        }

        const { data: profile } = await supabase
            .from("profiles")
            .select("business_name")
            .eq("id", user.id)
            .single();

        return profile?.business_name || "Your Business";

    } catch (error) {
        return "Your Business";
    }
}