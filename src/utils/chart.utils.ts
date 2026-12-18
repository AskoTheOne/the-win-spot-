import type { Lead, ChartDataPoint } from "@/types";
import { CHART_CONFIG } from "@/constants";

/**
 * Generate chart data from leads grouped by date
 */
export function generateChartDataFromLeads(leads: Lead[]): ChartDataPoint[] {
  const now = new Date();
  const data: ChartDataPoint[] = [];

  // Create a map for lead counts by date
  const leadsByDate = new Map<string, number>();

  // Initialize last N days with 0
  for (let i = CHART_CONFIG.DAYS_TO_SHOW - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateKey = date.toISOString().split("T")[0]; // YYYY-MM-DD
    leadsByDate.set(dateKey, 0);
  }

  // Count leads by date
  leads.forEach((lead) => {
    const dateKey = lead.created_at.split("T")[0];
    if (leadsByDate.has(dateKey)) {
      leadsByDate.set(dateKey, (leadsByDate.get(dateKey) || 0) + 1);
    }
  });

  // Convert to chart format
  leadsByDate.forEach((count, dateKey) => {
    const date = new Date(dateKey);
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      leads: count,
    });
  });

  return data;
}
