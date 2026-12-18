import { useState, useEffect } from "react";
import { CampaignService } from "@/services/campaigns.service";
import { LeadsService } from "@/services/leads.service";
import { ProfilesService } from "@/services/profiles.service";
import { generateChartDataFromLeads } from "@/utils/chart.utils";
import type { Metrics, ChartDataPoint, RecentActivity, Campaign } from "@/types";
import { CHART_CONFIG } from "@/constants";

/**
 * Custom hook for dashboard metrics
 */
export function useDashboardMetrics() {
  const [metrics, setMetrics] = useState<Metrics>({
    totalLeads: 0,
    activeCampaigns: 0,
    totalViews: 0,
    conversionRate: 0,
  });
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [topCampaigns, setTopCampaigns] = useState<Campaign[]>([]);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [flyerCredits, setFlyerCredits] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchMetrics = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch leads (last 30 days for chart, all for count)
      const [recentLeads, totalLeadsCount, campaigns, credits] = await Promise.all([
        LeadsService.getRecent(CHART_CONFIG.DAYS_TO_SHOW),
        LeadsService.getTotalCount(),
        CampaignService.getAll(),
        ProfilesService.getCredits(),
      ]);

      setFlyerCredits(credits);

      // Calculate metrics
      const activeCampaigns = campaigns.filter((c) => c.status === "active").length;
      const totalViews = campaigns.reduce((sum, c) => sum + (c.views_count || 0), 0);
      const conversionRate = totalViews > 0 ? (totalLeadsCount / totalViews) * 100 : 0;

      setMetrics({
        totalLeads: totalLeadsCount,
        activeCampaigns,
        totalViews,
        conversionRate,
      });

      // Generate chart data
      setChartData(generateChartDataFromLeads(recentLeads));

      // Top 5 campaigns
      setTopCampaigns(campaigns.slice(0, 5));

      // Recent activity (last 5 leads)
      setRecentActivity(
        recentLeads.slice(0, 5).map((lead) => ({
          id: lead.id,
          phone: lead.phone || "Unknown",
          prize_won: lead.prize_won || "Prize",
          created_at: lead.created_at,
        }))
      );
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to fetch metrics"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return {
    metrics,
    chartData,
    topCampaigns,
    recentActivity,
    flyerCredits,
    isLoading,
    error,
    refetch: fetchMetrics,
  };
}
