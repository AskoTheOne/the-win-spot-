import { createClient } from "@/lib/supabase/client";
import { sanitizeCampaignName, sanitizePrizeName } from "@/lib/sanitize";
import type { Campaign, Prize, Branding, SocialRequirements } from "@/types";

/**
 * Campaign Service
 * Handles all campaign-related database operations
 */
export class CampaignService {
  /**
   * Get Supabase client (lazy initialization)
   */
  private static getClient() {
    return createClient();
  }

  /**
   * Fetch all campaigns for the current user
   */
  static async getAll() {
    const supabase = this.getClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    const { data, error } = await supabase
      .from("campaigns")
      .select(`
        *,
        brand_preset:brand_presets(*)
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Fetch a single campaign by ID — SCOPED to current user
   * Use this for dashboard pages (edit, settings, etc.)
   */
  static async getById(id: string) {
    const supabase = this.getClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    const { data, error } = await supabase
      .from("campaigns")
      .select(`
        *,
        brand_preset:brand_presets(*)
      `)
      .eq("id", id)
      .eq("user_id", user.id) // ← OWNERSHIP CHECK
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Fetch a single campaign by ID — PUBLIC (no auth required)
   * Use this ONLY for the /play/[id] page where anyone can view
   */
  static async getByIdPublic(id: string) {
    const supabase = this.getClient();
    const { data, error } = await supabase
      .from("campaigns")
      .select(`
        *,
        brand_preset:brand_presets(*)
      `)
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Create a new campaign
   */
  static async create(campaignData: {
    name: string;
    game_type: string;
    prizes: Prize[];
    brand_preset_id?: number;
    branding_override?: Branding;
    social_requirements?: SocialRequirements;
  }) {
    const supabase = this.getClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    // 1. Check Subscription & Get Profile
    const { ProfilesService } = await import("./profiles.service");
    const profile = await ProfilesService.checkSubscriptionStatus();

    // 1b. Sanitize inputs
    const nameCheck = sanitizeCampaignName(campaignData.name);
    if (!nameCheck.valid) throw new Error(nameCheck.error);

    const sanitizedPrizes = campaignData.prizes.map(p => ({
      ...p,
      name: sanitizePrizeName(p.name),
    }));

    // 2. Check Campaign Limits (Super Admins bypass)
    if (profile.role !== "super_admin") {
      const limit = profile.campaign_limit || 1;

      const { count, error: countError } = await supabase
        .from("campaigns")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id);

      if (countError) throw countError;

      const currentCount = count || 0;

      if (currentCount >= limit) {
        throw new Error(`Campaign limit reached (${currentCount}/${limit}). Upgrade your plan to create more.`);
      }
    }

    const { data, error } = await supabase
      .from("campaigns")
      .insert({
        ...campaignData,
        name: nameCheck.sanitized,
        prizes: sanitizedPrizes,
        user_id: user.id
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update an existing campaign
   */
  static async update(id: string, updateData: {
    name: string;
    game_type: string;
    prizes: Prize[];
    brand_preset_id?: number | null;
    branding_override?: Branding | null;
    social_requirements?: SocialRequirements | null;
  }) {
    const supabase = this.getClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    // Sanitize inputs
    const nameCheck = sanitizeCampaignName(updateData.name);
    if (!nameCheck.valid) throw new Error(nameCheck.error);

    const sanitizedPrizes = updateData.prizes.map(p => ({
      ...p,
      name: sanitizePrizeName(p.name),
    }));

    const { data, error } = await supabase
      .from("campaigns")
      .update({
        ...updateData,
        name: nameCheck.sanitized,
        prizes: sanitizedPrizes,
      })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update campaign status
   * FIXED: Now scoped to current user
   */
  static async updateStatus(id: string, status: "active" | "paused" | "draft") {
    if (status === "active") {
      const { ProfilesService } = await import("./profiles.service");
      await ProfilesService.checkSubscriptionStatus();
    }

    const supabase = this.getClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    const { error } = await supabase
      .from("campaigns")
      .update({ status })
      .eq("id", id)
      .eq("user_id", user.id); // ← OWNERSHIP CHECK

    if (error) throw error;
  }

  /**
   * Update campaign name
   * FIXED: Now scoped to current user
   */
  static async updateName(id: string, name: string) {
    const supabase = this.getClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    const nameCheck = sanitizeCampaignName(name);
    if (!nameCheck.valid) throw new Error(nameCheck.error);

    const { error } = await supabase
      .from("campaigns")
      .update({ name: nameCheck.sanitized })
      .eq("id", id)
      .eq("user_id", user.id); // ← OWNERSHIP CHECK

    if (error) throw error;
  }

  /**
   * Delete a campaign and all associated data
   * Uses atomic DB function — all-or-nothing, no orphaned data
   */
  static async delete(id: string) {
    const supabase = this.getClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");

    const { data, error } = await supabase.rpc("delete_campaign_cascade", {
      p_campaign_id: id,
      p_user_id: user.id,
    });

    if (error) {
      if (error.message.includes("access denied")) {
        throw new Error("Campaign not found or access denied");
      }
      throw error;
    }
  }

  /**
   * Increment campaign views atomically
   * Uses RPC function (race condition fix)
   * NOTE: No user scope — this is called from the public play page
   */
  static async incrementViews(id: string) {
    const supabase = this.getClient();
    const { error } = await supabase.rpc("increment_views", {
      campaign_uuid: id,
    });
    if (error) {
      console.error("Failed to increment views:", error);
    }
  }

  /**
   * Pause all active campaigns for a user (e.g. on subscription expiration)
   */
  static async pauseAllActiveCampaigns(userId: string) {
    const supabase = this.getClient();
    const { error } = await supabase
      .from("campaigns")
      .update({ status: "paused" })
      .eq("user_id", userId)
      .eq("status", "active");

    if (error) throw error;
  }
}