// src/app/actions/get-campaign-analytics.ts
"use server";

import { createClient } from "@/lib/supabase/server";

// ── Types ──────────────────────────────────────────────────────

export interface CampaignAnalyticsData {
  campaign: {
    id: string;
    name: string;
    game_type: string;
    status: string;
    views_count: number;
    created_at: string;
  };
  leads: {
    id: string;
    created_at: string;
    prize_won: string | null;
    is_redeemed: boolean;
    game_result: string | null;
    email: string | null;
    redeemed_at: string | null;
    phone: string;
  }[];
  plays: {
    id: string;
    created_at: string;
    outcome: string | null;
    session_id: string | null;
  }[];
}

// ── Main Action ──────────────────────────────────────────────────

export async function getCampaignAnalytics(
  campaignId: string
): Promise<CampaignAnalyticsData | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    // Fetch campaign — verify ownership
    const { data: campaign, error: campError } = await supabase
      .from("campaigns")
      .select("id, name, game_type, status, views_count, created_at, user_id")
      .eq("id", campaignId)
      .single();

    if (campError || !campaign) return null;

    // Check ownership (unless super_admin)
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (campaign.user_id !== user.id && profile?.role !== "super_admin") {
      return null;
    }

    // Fetch all leads for this campaign
    const { data: leads } = await supabase
      .from("leads")
      .select(
        "id, created_at, prize_won, is_redeemed, game_result, email, redeemed_at, phone"
      )
      .eq("campaign_id", campaignId)
      .order("created_at", { ascending: false });

    // Fetch all plays for this campaign
    const { data: plays } = await supabase
      .from("plays")
      .select("id, created_at, outcome, session_id")
      .eq("campaign_id", campaignId)
      .order("created_at", { ascending: false });

    return {
      campaign: {
        id: campaign.id,
        name: campaign.name,
        game_type: campaign.game_type,
        status: campaign.status || "draft",
        views_count: campaign.views_count || 0,
        created_at: campaign.created_at,
      },
      leads: leads || [],
      plays: plays || [],
    };
  } catch (error) {
    console.error("[CampaignAnalytics] Error:", error);
    return null;
  }
}
