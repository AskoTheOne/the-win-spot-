import { createClient } from "@/lib/supabase/client";
import type { BrandPreset } from "@/types";

/**
 * Brand Presets Service
 * Handles all brand preset-related database operations
 * ALL queries are scoped to the current user for tenant isolation
 */
export class BrandPresetsService {
  /**
   * Get Supabase client (lazy initialization)
   */
  private static getClient() {
    return createClient();
  }

  /**
   * Helper: get current user ID or throw
   */
  private static async requireUser() {
    const supabase = this.getClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not authenticated");
    return { supabase, userId: user.id };
  }

  /**
   * Fetch all brand presets for the current user
   */
  static async getAll() {
    const { supabase, userId } = await this.requireUser();

    const { data, error } = await supabase
      .from("brand_presets")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Fetch a single brand preset by ID — SCOPED to current user
   */
  static async getById(id: number) {
    const { supabase, userId } = await this.requireUser();

    const { data, error } = await supabase
      .from("brand_presets")
      .select("*")
      .eq("id", id)
      .eq("user_id", userId) // ← OWNERSHIP CHECK
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Create a new brand preset
   */
  static async create(presetData: Omit<BrandPreset, "id">) {
    const { supabase, userId } = await this.requireUser();

    const payload = {
      ...presetData,
      user_id: userId
    };

    const { data, error } = await supabase
      .from("brand_presets")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update a brand preset — SCOPED to current user
   */
  static async update(id: number, presetData: Partial<BrandPreset>) {
    const { supabase, userId } = await this.requireUser();

    const { data, error } = await supabase
      .from("brand_presets")
      .update(presetData)
      .eq("id", id)
      .eq("user_id", userId) // ← OWNERSHIP CHECK
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Get campaigns that are using a specific preset
   * SCOPED to current user's campaigns only
   */
  static async getCampaignsUsingPreset(presetId: number): Promise<{ id: number; name: string }[]> {
    const { supabase, userId } = await this.requireUser();

    const { data, error } = await supabase
      .from("campaigns")
      .select("id, name")
      .eq("brand_preset_id", presetId)
      .eq("user_id", userId); // ← OWNERSHIP CHECK

    if (error) throw error;
    return data || [];
  }

  /**
   * Delete a brand preset — SCOPED to current user
   * If the preset is in use, detach it from campaigns first (set brand_preset_id to null)
   */
  static async delete(id: number, forceDetach: boolean = false) {
    const { supabase, userId } = await this.requireUser();

    // 1. Check usage (already scoped via getCampaignsUsingPreset)
    const campaigns = await this.getCampaignsUsingPreset(id);

    if (campaigns.length > 0 && !forceDetach) {
      const names = campaigns.map(c => c.name).join(", ");
      throw new Error(`PRESET_IN_USE:${names}`);
    }

    // 2. If force detach, remove preset reference from user's campaigns only
    if (campaigns.length > 0 && forceDetach) {
      const { error: detachError } = await supabase
        .from("campaigns")
        .update({ brand_preset_id: null })
        .eq("brand_preset_id", id)
        .eq("user_id", userId); // ← OWNERSHIP CHECK

      if (detachError) {
        console.error("BrandPresetsService.delete detach error:", detachError);
        throw detachError;
      }
    }

    // 3. Delete the preset (scoped to current user)
    const { error, count } = await supabase
      .from("brand_presets")
      .delete({ count: 'exact' })
      .eq("id", id)
      .eq("user_id", userId); // ← OWNERSHIP CHECK

    if (error) {
      console.error("BrandPresetsService.delete error:", error);
      throw error;
    }

    if (count === 0) {
      throw new Error("Failed to delete preset. It may not exist or you don't have permission.");
    }
  }
}