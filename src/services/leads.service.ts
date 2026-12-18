import { createClient } from "@/lib/supabase/client";
import type { Lead } from "@/types";

/**
 * Leads Service
 * Handles all lead-related database operations
 * ALL queries filter by current user's campaigns for tenant isolation
 */
export class LeadsService {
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
   * Fetch all leads belonging to the current user's campaigns
   */
  static async getAll() {
    const { supabase, userId } = await this.requireUser();

    const { data, error } = await supabase
      .from("leads")
      .select("*, campaigns!inner(user_id)")
      .eq("campaigns.user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Fetch all leads with pagination
   * More efficient than getAll() for large datasets
   */
  static async getAllPaginated(page: number = 1, pageSize: number = 50) {
    const { supabase, userId } = await this.requireUser();

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, count, error } = await supabase
      .from("leads")
      .select("*, campaigns!inner(user_id)", { count: "exact" })
      .eq("campaigns.user_id", userId)
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) throw error;
    return { data: data || [], total: count || 0 };
  }

  /**
   * Get total lead count for the current user's campaigns
   * Uses head:true for an efficient count-only query (no row data transferred)
   */
  static async getTotalCount(): Promise<number> {
    const { supabase, userId } = await this.requireUser();

    const { count, error } = await supabase
      .from("leads")
      .select("*, campaigns!inner(user_id)", { count: "exact", head: true })
      .eq("campaigns.user_id", userId);

    if (error) throw error;
    return count || 0;
  }

  /**
   * Fetch leads for a specific campaign
   * FIXED: Now scoped to current user's campaigns
   */
  static async getByCampaignId(campaignId: string) {
    const { supabase, userId } = await this.requireUser();

    const { data, error } = await supabase
      .from("leads")
      .select("*, campaigns!inner(user_id)")
      .eq("campaign_id", campaignId)
      .eq("campaigns.user_id", userId) // ← TENANT ISOLATION
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Fetch leads from the last N days
   * FIXED: Now scoped to current user's campaigns
   */
  static async getRecent(days: number = 30) {
    const { supabase, userId } = await this.requireUser();

    const since = new Date();
    since.setDate(since.getDate() - days);

    const { data, error } = await supabase
      .from("leads")
      .select("*, campaigns!inner(user_id)")
      .eq("campaigns.user_id", userId) // ← TENANT ISOLATION
      .gte("created_at", since.toISOString())
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  }
}