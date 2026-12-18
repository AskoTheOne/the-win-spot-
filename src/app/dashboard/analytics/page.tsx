"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  BarChart2, TrendingUp, Trophy, Mail, Activity,
  Lock, Sparkles, Loader2, RefreshCw,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ProfilesService } from "@/services/profiles.service";
import { PLAN_CONFIG, type PlanType } from "@/lib/plan-config";
import {
  getAnalyticsData,
  type AnalyticsData,
  type AnalyticsRange,
} from "@/app/actions/get-analytics";

// Lazy load chart components (recharts is heavy)
const PlaysAreaChart = dynamic(
  () => import("@/components/charts/AnalyticsCharts").then((mod) => ({ default: mod.PlaysAreaChart })),
  { loading: () => <ChartLoadingPlaceholder h="h-[300px]" />, ssr: false }
);

const WinLossPieChart = dynamic(
  () => import("@/components/charts/AnalyticsCharts").then((mod) => ({ default: mod.WinLossPieChart })),
  { loading: () => <ChartLoadingPlaceholder h="h-[280px]" />, ssr: false }
);

const PrizeBarChart = dynamic(
  () => import("@/components/charts/AnalyticsCharts").then((mod) => ({ default: mod.PrizeBarChart })),
  { loading: () => <ChartLoadingPlaceholder h="h-[280px]" />, ssr: false }
);

function ChartLoadingPlaceholder({ h }: { h: string }) {
  const { t } = useLanguage();
  return <div className={`${h} flex items-center justify-center text-muted-foreground`}>{t('analytics_loading_chart')}</div>;
}

// ── Plan gate check ──────────────────────────────────────────────

function canAccessAnalytics(planType: string | null | undefined, role: string | null | undefined): boolean {
  if (role === "super_admin") return true;
  if (!planType) return false;
  const config = PLAN_CONFIG[planType as PlanType];
  // Growth and Business plans have advancedAnalytics = true
  return config?.advancedAnalytics === true;
}

// ── Range labels ─────────────────────────────────────────────────

const RANGE_OPTIONS: { value: AnalyticsRange; labelKey: 'analytics_range_7d' | 'analytics_range_30d' | 'analytics_range_90d' | 'analytics_range_all' }[] = [
  { value: "7d", labelKey: "analytics_range_7d" },
  { value: "30d", labelKey: "analytics_range_30d" },
  { value: "90d", labelKey: "analytics_range_90d" },
  { value: "all", labelKey: "analytics_range_all" },
];

// ── Page Component ───────────────────────────────────────────────

export default function AnalyticsPage() {
  const { t } = useLanguage();

  // Plan gate state
  const [hasAccess, setHasAccess] = useState<boolean | null>(null); // null = loading

  // Analytics state
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check plan access on mount
  useEffect(() => {
    ProfilesService.getCurrentUserProfile()
      .then((profile) => {
        setHasAccess(canAccessAnalytics(profile?.plan_type, profile?.role));
      })
      .catch(() => setHasAccess(false));
  }, []);

  // Fetch analytics data
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getAnalyticsData(range);
      setData(result);
    } catch {
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, [range]);

  useEffect(() => {
    if (hasAccess === true) {
      fetchData();
    }
  }, [hasAccess, fetchData]);

  // ── Loading state (plan check) ─────────────────────────────────
  if (hasAccess === null) {
    return (
      <div className="space-y-8 animate-pulse">
        <div>
          <div className="h-9 w-56 rounded-lg bg-muted/50" />
          <div className="h-5 w-80 rounded-lg bg-muted/50 mt-2" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-[118px] rounded-xl bg-muted/50 border border-border/40" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-[420px] rounded-xl bg-muted/50 border border-border/40" />
          <div className="h-[420px] rounded-xl bg-muted/50 border border-border/40" />
        </div>
      </div>
    );
  }

  // ── Locked state (plan not eligible) ───────────────────────────
  if (!hasAccess) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('analytics_title')}</h1>
          <p className="text-muted-foreground mt-2">{t('analytics_subtitle')}</p>
        </div>

        <Card className="bg-card border-border shadow-sm">
          <CardContent className="flex flex-col items-center justify-center py-20 text-center space-y-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
              <Lock className="w-10 h-10 text-amber-500" />
            </div>
            <div className="space-y-2 max-w-md">
              <h2 className="text-2xl font-bold text-foreground">{t('analytics_unlock_title')}</h2>
              <p className="text-muted-foreground">
                {t('analytics_unlock_desc')}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/choose-plan">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8">
                  <Sparkles className="w-4 h-4 me-2" />
                  {t('analytics_upgrade_btn')}
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                  {t('analytics_back_btn')}
                </Button>
              </Link>
            </div>

            {/* Feature preview cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mt-8 opacity-50 pointer-events-none select-none">
              {[
                { icon: Activity, labelKey: "analytics_feat_play" as const, descKey: "analytics_feat_play_desc" as const },
                { icon: Trophy, labelKey: "analytics_feat_win" as const, descKey: "analytics_feat_win_desc" as const },
                { icon: BarChart2, labelKey: "analytics_feat_prize" as const, descKey: "analytics_feat_prize_desc" as const },
              ].map((feat, i) => (
                <div key={i} className="p-4 rounded-xl bg-muted/30 border border-border/40 text-center">
                  <feat.icon className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">{t(feat.labelKey)}</p>
                  <p className="text-xs text-muted-foreground">{t(feat.descKey)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ── Data loading state ─────────────────────────────────────────
  if (isLoading || !data) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="h-9 w-56 rounded-lg bg-muted/50" />
            <div className="h-5 w-80 rounded-lg bg-muted/50 mt-2" />
          </div>
          <div className="h-10 w-44 rounded-lg bg-muted/50" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-[118px] rounded-xl bg-muted/50 border border-border/40" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-[420px] rounded-xl bg-muted/50 border border-border/40" />
          <div className="h-[420px] rounded-xl bg-muted/50 border border-border/40" />
        </div>
        <div className="h-[400px] rounded-xl bg-muted/50 border border-border/40" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-[350px] rounded-xl bg-muted/50 border border-border/40" />
          <div className="h-[200px] rounded-xl bg-muted/50 border border-border/40" />
        </div>
      </div>
    );
  }

  // ── Render analytics ──────────────────────────────────────────

  const { overview, playsOverTime, winLoss, campaignPerformance, prizeDistribution, gameTypeComparison } = data;

  return (
    <div className="space-y-8">
      {/* Header + Date Range Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('analytics_title')}</h1>
          <p className="text-muted-foreground mt-2">{t('analytics_subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={range} onValueChange={(v) => setRange(v as AnalyticsRange)}>
            <SelectTrigger className="w-[170px] bg-card border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border text-popover-foreground">
              {RANGE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {t(opt.labelKey)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="icon"
            onClick={fetchData}
            className="border-border text-foreground hover:bg-muted"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Section 1: Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t('analytics_total_plays')}</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{overview.totalPlays.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">{t('analytics_total_plays_desc')}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t('analytics_win_rate')}</CardTitle>
            <Trophy className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{overview.winRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">{t('analytics_win_rate_desc')}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t('analytics_redemption_rate')}</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{overview.redemptionRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">{t('analytics_redemption_rate_desc')}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{t('analytics_email_capture')}</CardTitle>
            <Mail className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{overview.emailCaptureRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">{t('analytics_email_capture_desc')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Section 2 + 3: Plays Over Time + Win/Loss */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Plays Over Time */}
        <Card className="bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">{t('analytics_chart_plays')}</CardTitle>
            <p className="text-sm text-muted-foreground">{t('analytics_chart_plays_desc')}</p>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <PlaysAreaChart data={playsOverTime} />
            </div>
          </CardContent>
        </Card>

        {/* Win vs Loss */}
        <Card className="bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">{t('analytics_chart_winloss')}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {winLoss.won + winLoss.lost > 0
                ? `${winLoss.won.toLocaleString()} ${t('analytics_wins').toLowerCase()} · ${winLoss.lost.toLocaleString()} ${t('analytics_losses').toLowerCase()}`
                : t('analytics_no_data')}
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <WinLossPieChart data={winLoss} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Section 4: Campaign Performance Table */}
      <Card className="bg-card border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">{t('analytics_top_campaigns')}</CardTitle>
          <p className="text-sm text-muted-foreground">{t('analytics_top_campaigns_desc')}</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            {campaignPerformance.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                {t('analytics_no_campaigns')}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">{t('analytics_table_campaign')}</TableHead>
                    <TableHead className="text-muted-foreground text-end">{t('analytics_table_views')}</TableHead>
                    <TableHead className="text-muted-foreground text-end">{t('analytics_table_plays')}</TableHead>
                    <TableHead className="text-muted-foreground text-end">{t('analytics_table_leads')}</TableHead>
                    <TableHead className="text-muted-foreground text-end">{t('analytics_table_conversion')}</TableHead>
                    <TableHead className="text-muted-foreground text-end">{t('analytics_table_winrate')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaignPerformance.map((c) => (
                    <TableRow key={c.id} className="border-border hover:bg-muted/50">
                      <TableCell className="font-medium text-foreground max-w-[200px] truncate">
                        {c.name}
                      </TableCell>
                      <TableCell className="text-end text-muted-foreground">
                        {c.views.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-end text-muted-foreground">
                        {c.plays.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-end text-muted-foreground">
                        {c.leads.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-end">
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-500">
                          {c.conversionRate.toFixed(1)}%
                        </span>
                      </TableCell>
                      <TableCell className="text-end">
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-500">
                          {c.winRate.toFixed(1)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Section 5 + 6: Prize Distribution + Game Type */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prize Distribution */}
        <Card className="bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">{t('analytics_chart_prize')}</CardTitle>
            <p className="text-sm text-muted-foreground">{t('analytics_chart_prize_desc')}</p>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <PrizeBarChart data={prizeDistribution} />
            </div>
          </CardContent>
        </Card>

        {/* Game Type Comparison */}
        <Card className="bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-foreground">{t('analytics_game_type')}</CardTitle>
            <p className="text-sm text-muted-foreground">{t('analytics_game_type_desc')}</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 h-full">
              {/* Spin to Win */}
              <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-blue-500/5 border border-blue-500/20">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-3">
                  <Loader2 className="w-6 h-6 text-blue-500 animate-spin-slow" />
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {gameTypeComparison.spinToWin.count.toLocaleString()}
                </p>
                <p className="text-sm font-medium text-muted-foreground mt-1">{t('analytics_spin_to_win')}</p>
                <span className="mt-2 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-500">
                  {gameTypeComparison.spinToWin.percentage.toFixed(1)}%
                </span>
              </div>

              {/* Scratch & Win */}
              <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-purple-500/5 border border-purple-500/20">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-3">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {gameTypeComparison.scratchAndWin.count.toLocaleString()}
                </p>
                <p className="text-sm font-medium text-muted-foreground mt-1">{t('analytics_scratch_and_win')}</p>
                <span className="mt-2 px-2 py-0.5 rounded-full text-xs font-medium bg-purple-500/10 text-purple-500">
                  {gameTypeComparison.scratchAndWin.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
