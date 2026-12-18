import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types";
import { SupabaseClient } from "@supabase/supabase-js";

/**
 * Profiles Service
 * Handles user profile-related database operations
 */
export class ProfilesService {
  /**
   * Get Supabase client (lazy initialization)
   */
  private static getClient(client?: SupabaseClient) {
    if (client) return client;
    return createClient();
  }

  /**
   * Get current user's profile
   */
  static async getCurrentUserProfile(client?: SupabaseClient) {
    const supabase = this.getClient(client);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get user credits
   */
  static async getCredits(client?: SupabaseClient): Promise<number> {
    const profile = await this.getCurrentUserProfile(client);
    if (profile?.role === "super_admin") return Infinity;
    return profile?.flyer_credits ?? 0;
  }

  /**
   * Update user credits
   */
  static async updateCredits(credits: number, client?: SupabaseClient) {
    const supabase = this.getClient(client);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    const { error } = await supabase
      .from("profiles")
      .update({ flyer_credits: credits })
      .eq("id", user.id);

    if (error) throw error;
  }

  /**
   * Deduct credits
   */
  static async deductCredits(amount: number = 1, client?: SupabaseClient) {
    const currentCredits = await this.getCredits(client);
    if (currentCredits === Infinity) return; // Skip deduction for super admin
    await this.updateCredits(currentCredits - amount, client);
  }

  /**
   * Check subscription status and auto-pause if expired
   */
  static async checkSubscriptionStatus(client?: SupabaseClient) {
    const profile = await this.getCurrentUserProfile(client);
    if (!profile) throw new Error("Profile not found");

    // Super Admins bypass checks
    if (profile.role === "super_admin") return profile;

    const supabase = this.getClient(client);

    // 1. Check if already paused/inactive
    if (profile.subscription_status !== "active") {
      throw new Error("Your subscription is paused or inactive. Please contact support.");
    }

    // 2. Check Expiration
    const now = new Date();
    const expirationDate = new Date(profile.current_period_end);

    if (expirationDate < now) {
      // Auto-pause the subscription in DB
      await supabase
        .from("profiles")
        .update({ subscription_status: "paused" })
        .eq("id", profile.id);

      // Auto-pause all campaigns
      const { CampaignService } = await import("./campaigns.service");
      await CampaignService.pauseAllActiveCampaigns(profile.id);

      throw new Error("Your subscription has expired. Please renew to continue.");
    }

    return profile;
  }
}
