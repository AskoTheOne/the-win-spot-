// src/app/actions/get-analytics.ts
"use server";

import { createClient } from "@/lib/supabase/server";

// ── Types ──────────────────────────────────────────────────────

export type AnalyticsRange = "7d" | "30d" | "90d" | "all";

export interface AnalyticsOverview {
  totalPlays: number;
  winRate: number;
  redemptionRate: number;
  emailCaptureRate: number;
}

export interface PlaysOverTimePoint {
  date: string;
  plays: number;
}

export interface WinLossBreakdown {
  won: number;
  lost: number;
}

export interface CampaignPerformance {
  id: string;
  name: string;
  views: number;
  plays: number;
  leads: number;
  conversionRate: number;
  winRate: number;
}

export interface PrizeDistributionItem {
  prize: string;
  count: number;
}

export interface GameTypeComparison {
  spinToWin: { count: number; percentage: number };
  scratchAndWin: { count: number; percentage: number };
}

export interface AnalyticsData {
  overview: AnalyticsOverview;
  playsOverTime: PlaysOverTimePoint[];
  winLoss: WinLossBreakdown;
  campaignPerformance: CampaignPerformance[];
  prizeDistribution: PrizeDistributionItem[];
  gameTypeComparison: GameTypeComparison;
}

// ── Helpers ──────────────────────────────────────────────────────

function getRangeDate(range: AnalyticsRange): Date | null {
  if (range === "all") return null;
  const now = new Date();
  const daysMap: Record<string, number> = { "7d": 7, "30d": 30, "90d": 90 };
  now.setDate(now.getDate() - (daysMap[range] || 30));
  return now;
}

function getDaysCount(range: AnalyticsRange): number {
  const map: Record<string, number> = { "7d": 7, "30d": 30, "90d": 90, "all": 90 };
  return map[range] || 30;
}

// ── Main Action ──────────────────────────────────────────────────

export async function getAnalyticsData(
  range: AnalyticsRange = "30d"
): Promise<AnalyticsData> {
  const emptyResult: AnalyticsData = {
    overview: { totalPlays: 0, winRate: 0, redemptionRate: 0, emailCaptureRate: 0 },
    playsOverTime: [],
    winLoss: { won: 0, lost: 0 },
    campaignPerformance: [],
    prizeDistribution: [],
    gameTypeComparison: {
      spinToWin: { count: 0, percentage: 0 },
      scratchAndWin: { count: 0, percentage: 0 },
    },
  };

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return emptyResult;

    const rangeDate = getRangeDate(range);
    const rangeISO = rangeDate?.toISOString();

    // ── 1. Fetch user's campaign IDs ────────────────────────────
    const { data: campaigns, error: campError } = await supabase
      .from("campaigns")
      .select("id, name, game_type, views_count, created_at")
      .eq("user_id", user.id);

    if (campError || !campaigns || campaigns.length === 0) return emptyResult;

    const campaignIds = campaigns.map((c) => c.id);

    // ── 2. Fetch plays for user's campaigns ─────────────────────
    let playsQuery = supabase
      .from("plays")
      .select("id, campaign_id, outcome, session_id, created_at")
      .in("campaign_id", campaignIds);

    if (rangeISO) playsQuery = playsQuery.gte("created_at", rangeISO);

    const { data: plays } = await playsQuery;
    const allPlays = plays || [];

    // ── 3. Fetch leads for user's campaigns ─────────────────────
    let leadsQuery = supabase
      .from("leads")
      .select("id, campaign_id, prize_won, is_redeemed, game_played, game_result, email, redeemed_at, created_at")
      .in("campaign_id", campaignIds);

    if (rangeISO) leadsQuery = leadsQuery.gte("created_at", rangeISO);

    const { data: leads } = await leadsQuery;
    const allLeads = leads || [];

    // ── 4. Calculate Overview Stats ─────────────────────────────

    const totalPlays = allPlays.length;
    const winsCount = allPlays.filter((p) => p.outcome === "won").length;
    const winRate = totalPlays > 0 ? (winsCount / totalPlays) * 100 : 0;

    const totalLeads = allLeads.length;
    const redeemedCount = allLeads.filter((l) => l.is_redeemed === true).length;
    const redemptionRate = totalLeads > 0 ? (redeemedCount / totalLeads) * 100 : 0;

    const emailCount = allLeads.filter((l) => l.email && l.email.trim() !== "").length;
    const emailCaptureRate = totalLeads > 0 ? (emailCount / totalLeads) * 100 : 0;

    // ── 5. Plays Over Time ──────────────────────────────────────

    const daysToShow = getDaysCount(range);
    const now = new Date();
    const playsByDate = new Map<string, number>();

    // Initialize days
    for (let i = daysToShow - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      playsByDate.set(d.toISOString().split("T")[0], 0);
    }

    allPlays.forEach((p) => {
      const dateKey = p.created_at.split("T")[0];
      if (playsByDate.has(dateKey)) {
        playsByDate.set(dateKey, (playsByDate.get(dateKey) || 0) + 1);
      }
    });

    const playsOverTime: PlaysOverTimePoint[] = [];
    playsByDate.forEach((count, dateKey) => {
      const d = new Date(dateKey);
      playsOverTime.push({
        date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        plays: count,
      });
    });

    // ── 6. Win vs Loss Breakdown ────────────────────────────────

    const lostCount = allPlays.filter((p) => p.outcome === "lost").length;
    const winLoss: WinLossBreakdown = { won: winsCount, lost: lostCount };

    // ── 7. Campaign Performance ─────────────────────────────────

    const campaignPerformance: CampaignPerformance[] = campaigns.map((c) => {
      const cPlays = allPlays.filter((p) => p.campaign_id === c.id);
      const cLeads = allLeads.filter((l) => l.campaign_id === c.id);
      const cWins = cPlays.filter((p) => p.outcome === "won").length;
      const views = c.views_count || 0;

      return {
        id: c.id,
        name: c.name,
        views,
        plays: cPlays.length,
        leads: cLeads.length,
        conversionRate: views > 0 ? (cLeads.length / views) * 100 : 0,
        winRate: cPlays.length > 0 ? (cWins / cPlays.length) * 100 : 0,
      };
    })
      .sort((a, b) => b.leads - a.leads)
      .slice(0, 10);

    // ── 8. Prize Distribution ───────────────────────────────────

    const prizeCounts = new Map<string, number>();
    allLeads.forEach((l) => {
      if (l.prize_won) {
        prizeCounts.set(l.prize_won, (prizeCounts.get(l.prize_won) || 0) + 1);
      }
    });

    const prizeDistribution: PrizeDistributionItem[] = Array.from(prizeCounts.entries())
      .map(([prize, count]) => ({ prize, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    // ── 9. Game Type Comparison ─────────────────────────────────

    const spinCount = allLeads.filter((l) => l.game_played === "Spin to Win").length;
    const scratchCount = allLeads.filter((l) => l.game_played === "Scratch & Win").length;
    const gameTotal = spinCount + scratchCount;

    const gameTypeComparison: GameTypeComparison = {
      spinToWin: {
        count: spinCount,
        percentage: gameTotal > 0 ? (spinCount / gameTotal) * 100 : 0,
      },
      scratchAndWin: {
        count: scratchCount,
        percentage: gameTotal > 0 ? (scratchCount / gameTotal) * 100 : 0,
      },
    };

    return {
      overview: { totalPlays, winRate, redemptionRate, emailCaptureRate },
      playsOverTime,
      winLoss,
      campaignPerformance,
      prizeDistribution,
      gameTypeComparison,
    };
  } catch (error) {
    console.error("[Analytics] Error fetching data:", error);
    return emptyResult;
  }
}
