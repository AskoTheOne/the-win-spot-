"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ChevronLeft, Eye, Activity, Users, Trophy, TrendingUp,
  Pencil, ArrowRight,
} from "lucide-react";
import { formatDateWithTime } from "@/utils/date.utils";
import type { CampaignAnalyticsData } from "@/app/actions/get-campaign-analytics";
import { useLanguage } from "@/context/LanguageContext";

// Lazy load chart components
const PlaysAreaChart = dynamic(
  () => import("@/components/charts/AnalyticsCharts").then((mod) => ({ default: mod.PlaysAreaChart })),
  { loading: () => <ChartLoadingPlaceholder h="h-[300px]" />, ssr: false }
);

const PrizeBarChart = dynamic(
  () => import("@/components/charts/AnalyticsCharts").then((mod) => ({ default: mod.PrizeBarChart })),
  { loading: () => <ChartLoadingPlaceholder h="h-[280px]" />, ssr: false }
);

function ChartLoadingPlaceholder({ h }: { h: string }) {
  const { t } = useLanguage();
  return <div className={`${h} flex items-center justify-center text-muted-foreground`}>{t('analytics_loading_chart')}</div>;
}

// ── Helpers ──────────────────────────────────────────────────────

function generateLeadsOverTime(leads: CampaignAnalyticsData["leads"], language: string) {
  const now = new Date();
  const byDate = new Map<string, number>();

  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    byDate.set(d.toISOString().split("T")[0], 0);
  }

  leads.forEach((l) => {
    const key = l.created_at.split("T")[0];
    if (byDate.has(key)) {
      byDate.set(key, (byDate.get(key) || 0) + 1);
    }
  });

  const localeMap: Record<string, string> = { en: "en-US", fr: "fr-FR", ar: "ar-EG" };
  const locale = localeMap[language] || "en-US";

  const result: { date: string; plays: number }[] = [];
  byDate.forEach((count, dateKey) => {
    const d = new Date(dateKey);
    result.push({
      date: d.toLocaleDateString(locale, { month: "short", day: "numeric" }),
      plays: count,
    });
  });
  return result;
}

function getPrizeDistribution(leads: CampaignAnalyticsData["leads"]) {
  const counts = new Map<string, number>();
  leads.forEach((l) => {
    if (l.prize_won) {
      counts.set(l.prize_won, (counts.get(l.prize_won) || 0) + 1);
    }
  });
  return Array.from(counts.entries())
    .map(([prize, count]) => ({ prize, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

// ── Status & Game Type Badges ────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  const { t } = useLanguage();
  switch (status) {
    case "active":
      return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 hover:bg-green-500/20">{t("campaigns_status_active")}</Badge>;
    case "paused":
      return <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20 hover:bg-yellow-500/20">{t("campaigns_status_paused")}</Badge>;
    default:
      return <Badge className="bg-muted text-muted-foreground border-border hover:bg-muted/80">{t("campaigns_status_draft")}</Badge>;
  }
}

function GameTypeBadge({ type }: { type: string }) {
  const { t } = useLanguage();
  const label = type === "scratch" ? t("game_scratch_title") : t("game_spin_title");
  return (
    <Badge variant="outline" className="border-border text-muted-foreground">
      {label}
    </Badge>
  );
}

// ── Funnel Step Component ────────────────────────────────────────

function FunnelStep({
  label,
  count,
  dropOff,
  icon: Icon,
  color,
  showArrow = true,
}: {
  label: string;
  count: number;
  dropOff: string;
  icon: React.ElementType;
  color: string;
  showArrow?: boolean;
}) {
  return (
    <>
      <Card className="bg-card border-border shadow-sm flex-1 min-w-0">
        <CardContent className="p-4 text-center">
          <div className={`w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
          <p className="text-2xl font-bold text-foreground">{count.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">{label}</p>
          <p className="text-xs font-medium mt-1 text-muted-foreground">{dropOff}</p>
        </CardContent>
      </Card>
      {showArrow && (
        <div className="hidden sm:flex items-center justify-center px-1 text-muted-foreground/40">
          <ArrowRight className="w-5 h-5" />
        </div>
      )}
    </>
  );
}

// ── Main Component ───────────────────────────────────────────────

export default function CampaignAnalyticsClient({
  data,
}: {
  data: CampaignAnalyticsData;
}) {
  const { t, language } = useLanguage();
  const { campaign, leads, plays } = data;

  // ── Computed values ──────────────────────────────────────────
  const totalPlays = plays.length;
  const totalLeads = leads.length;
  const totalViews = campaign.views_count;
  const winsCount = plays.filter((p) => p.outcome === "won").length;
  const winRate = totalPlays > 0 ? (winsCount / totalPlays) * 100 : 0;
  const redeemedCount = leads.filter((l) => l.is_redeemed === true).length;
  const redemptionRate = totalLeads > 0 ? (redeemedCount / totalLeads) * 100 : 0;

  const leadsOverTime = generateLeadsOverTime(leads, language);
  const prizeDistribution = getPrizeDistribution(leads);
  const recentLeads = leads.slice(0, 20);

  // Funnel
  const funnelSteps = [
    { label: t("campaign_analytics_views"), count: totalViews, prev: null },
    { label: t("campaign_analytics_plays"), count: totalPlays, prev: totalViews },
    { label: t("campaign_analytics_leads"), count: totalLeads, prev: totalPlays },
    { label: t("campaign_analytics_table_redeemed"), count: redeemedCount, prev: totalLeads },
  ];

  function funnelDropOff(current: number, prev: number | null): string {
    if (prev === null) return "—";
    if (prev === 0) return "—";
    return `${((current / prev) * 100).toFixed(1)}%`;
  }

  const funnelIcons = [Eye, Activity, Users, Trophy];
  const funnelColors = [
    "bg-blue-500/10 text-blue-500",
    "bg-purple-500/10 text-purple-500",
    "bg-green-500/10 text-green-500",
    "bg-orange-500/10 text-orange-500",
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-2">
          <Link
            href="/dashboard/campaigns"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {t("campaign_analytics_back")}
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {campaign.name}
          </h1>
          <div className="flex items-center gap-2 flex-wrap">
            <GameTypeBadge type={campaign.game_type} />
            <StatusBadge status={campaign.status} />
          </div>
        </div>
        <Link href={`/dashboard/edit/${campaign.id}`}>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
            <Pencil className="w-4 h-4 me-2" />
            {t("campaign_analytics_edit")}
          </Button>
        </Link>
      </div>

      {/* Section 1: Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("campaign_analytics_views")}</CardTitle>
            <Eye className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalViews.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("campaign_analytics_plays")}</CardTitle>
            <Activity className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalPlays.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("campaign_analytics_leads")}</CardTitle>
            <Users className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalLeads.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("campaign_analytics_win_rate")}</CardTitle>
            <Trophy className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{winRate.toFixed(1)}%</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm col-span-2 sm:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t("campaign_analytics_redemption")}</CardTitle>
            <TrendingUp className="h-4 w-4 text-pink-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{redemptionRate.toFixed(1)}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Section 2: Leads Over Time */}
      <Card className="bg-card border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">{t("campaign_analytics_chart_leads")}</CardTitle>
          <p className="text-sm text-muted-foreground">{t("campaign_analytics_chart_leads_desc")}</p>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <PlaysAreaChart data={leadsOverTime} />
          </div>
        </CardContent>
      </Card>

      {/* Section 3: Conversion Funnel */}
      <Card className="bg-card border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">{t("campaign_analytics_funnel")}</CardTitle>
          <p className="text-sm text-muted-foreground">{t("campaign_analytics_funnel_desc")}</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-stretch gap-3 sm:gap-0">
            {funnelSteps.map((step, i) => (
              <FunnelStep
                key={step.label}
                label={step.label}
                count={step.count}
                dropOff={funnelDropOff(step.count, step.prev)}
                icon={funnelIcons[i]}
                color={funnelColors[i]}
                showArrow={i < funnelSteps.length - 1}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Section 4: Prize Distribution */}
      <Card className="bg-card border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">{t("campaign_analytics_prize_dist")}</CardTitle>
          <p className="text-sm text-muted-foreground">{t("campaign_analytics_prize_dist_desc")}</p>
        </CardHeader>
        <CardContent>
          <div className="h-[280px] w-full">
            <PrizeBarChart data={prizeDistribution} />
          </div>
        </CardContent>
      </Card>

      {/* Section 5: Recent Leads Table */}
      <Card className="bg-card border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">{t("campaign_analytics_recent_leads")}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {t("campaign_analytics_recent_last")}{recentLeads.length}{t("campaign_analytics_recent_of")}{totalLeads}{t("campaign_analytics_recent_total")}
          </p>
        </CardHeader>
        <CardContent className="p-0">
          {recentLeads.length === 0 ? (
            <div className="text-center text-muted-foreground py-12">
              {t("campaign_analytics_no_leads")}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground font-medium">{t("campaign_analytics_table_phone")}</TableHead>
                    <TableHead className="text-muted-foreground font-medium">{t("campaign_analytics_table_prize")}</TableHead>
                    <TableHead className="text-muted-foreground font-medium">{t("campaign_analytics_table_result")}</TableHead>
                    <TableHead className="text-muted-foreground font-medium">{t("campaign_analytics_table_redeemed")}</TableHead>
                    <TableHead className="text-muted-foreground font-medium">{t("campaign_analytics_table_date")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentLeads.map((lead) => (
                    <TableRow key={lead.id} className="border-border hover:bg-muted/50">
                      <TableCell className="font-mono text-foreground">{lead.phone}</TableCell>
                      <TableCell className="text-muted-foreground">{lead.prize_won || "—"}</TableCell>
                      <TableCell>
                        {lead.game_result === "won" ? (
                          <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                            {t("campaign_analytics_badge_won")}
                          </Badge>
                        ) : (
                          <Badge className="bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20">
                            {t("campaign_analytics_badge_lost")}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {lead.is_redeemed ? (
                          <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                            {t("campaign_analytics_badge_yes")}
                          </Badge>
                        ) : (
                          <Badge className="bg-muted text-muted-foreground border-border">
                            {t("campaign_analytics_badge_no")}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {formatDateWithTime(lead.created_at)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
