import { createClient } from "@/lib/supabase/client";
import type { FlyerRequest } from "@/types";

/**
 * Flyer Requests Service
 * Handles flyer request-related database operations
 */
export class FlyerRequestsService {
  /**
   * Get Supabase client (lazy initialization)
   */
  private static getClient() {
    return createClient();
  }

  /**
   * Create a new flyer request
   */
  static async create(requestData: {
    user_id: string;
    campaign_id: string;
    campaign_name: string;
    logo_url?: string | null;
    business_domain?: string | null;
    description?: string | null;
  }) {
    // 1. Check Subscription First
    // This will throw if inactive or expired
    const profile = await (await import("./profiles.service")).ProfilesService.checkSubscriptionStatus();

    const supabase = this.getClient();
    const { data, error } = await supabase
      .from("flyer_requests")
      .insert({
        ...requestData,
        status: "pending",
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get all flyer requests for current user
   */
  static async getCurrentUserRequests() {
    const supabase = this.getClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    const { data, error } = await supabase
      .from("flyer_requests")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  }
}
