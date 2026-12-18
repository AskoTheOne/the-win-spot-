"use server";

import { createClient } from "@/lib/supabase/server";
import { FlyerRequest } from "@/types";

/**
 * Get all flyer requests for the current authenticated user
 */
export async function getUserFlyerRequests(): Promise<{ requests: FlyerRequest[]; error?: string }> {
    try {
        const supabase = await createClient();

        // Get current user
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return { requests: [], error: "Not authenticated" };
        }

        // Fetch requests
        const { data: requests, error: requestsError } = await supabase
            .from("flyer_requests")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (requestsError) throw requestsError;

        return { requests: requests || [] };
    } catch (error: any) {
        console.error("Failed to fetch user flyer requests:", error);
        return { requests: [], error: error.message };
    }
}

/**
 * Cancel a flyer request and refund credit
 */
export async function cancelFlyerRequest(requestId: string): Promise<{ success: boolean; error?: string }> {
    try {
        const supabase = await createClient();

        // Get current user
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return { success: false, error: "Not authenticated" };
        }

        // 1. Debug: Fetch request first to see what's wrong
        const { data: existingRequest, error: fetchError } = await supabase
            .from("flyer_requests")
            .select("id, status, user_id")
            .eq("id", requestId)
            .single();

        if (fetchError || !existingRequest) {
            console.error("Debug Fetch Error:", fetchError);
            return { success: false, error: "Debug: Request not found in DB." };
        }

        if (existingRequest.user_id !== user.id) {
            return { success: false, error: "Debug: Request belongs to another user." };
        }

        if (existingRequest.status !== 'pending') {
            return { success: false, error: `Debug: Request status is '${existingRequest.status}', expected 'pending'.` };
        }

        // 2. Attempt to update status to 'cancelled' securely
        // We use a single query to ensure atomicity: "Update WHERE id=... AND status='pending'"
        const { data: updatedRequest, error: updateError } = await supabase
            .from("flyer_requests")
            .update({ status: 'cancelled' })
            .eq("id", requestId)
            .eq("user_id", user.id)
            .eq("status", "pending") // CRITICAL: Only allow if currently pending
            .select()
            .maybeSingle();

        if (updateError || !updatedRequest) {
            // Include actual error for debugging
            const debugMsg = updateError ? updateError.message : "No row returned (request not found or not pending)";
            console.error("Cancellation Failed:", updateError);
            return { success: false, error: `Request cannot be cancelled: ${debugMsg}` };
        }

        // 2. Refund credit
        // Only reached if step 1 was successful (row updated)
        const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("flyer_credits, role")
            .eq("id", user.id)
            .single();

        if (profileError) {
            // Log this! Critical error: User cancelled but couldn't fetch profile for refund.
            console.error("CRITICAL: User cancelled request " + requestId + " but profile fetch failed.", profileError);
            // We still return success because the request WAS cancelled, but maybe warn/log?
            // Ideally we retry or have a transaction. For now, we proceed to try refund.
        } else {
            // Only refund if not super_admin
            if (profile.role !== 'super_admin') {
                const { error: refundError } = await supabase
                    .from("profiles")
                    .update({ flyer_credits: (profile.flyer_credits || 0) + 1 })
                    .eq("id", user.id);

                if (refundError) {
                    console.error("CRITICAL: Failed to refund credit for request " + requestId, refundError);
                    // Technically partial failure, but we shouldn't revert the cancellation.
                    // User might contact support.
                }
            }
        }

        return { success: true };
    } catch (error: any) {
        console.error("Failed to cancel flyer request:", error);
        return { success: false, error: error.message };
    }
}
