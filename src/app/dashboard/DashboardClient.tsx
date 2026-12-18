"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Activity, TrendingUp, Plus, Palette, Eye, Loader2, Sparkles } from "lucide-react";
import { useDashboardMetrics } from "@/hooks/useDashboardMetrics";
import { useLanguage } from "@/context/LanguageContext";
import { getRelativeTime } from "@/utils/date.utils";
import OnboardingModal from "@/components/OnboardingModal";
import { useState } from "react";

// Lazy load — recharts won't be in the initial bundle
const LeadsChart = dynamic(
    () => import("@/components/charts/LeadsChart").then(mod => ({ default: mod.LeadsChart })),
    {
        loading: () => {
            const { t } = useLanguage();
            return <div className="h-[300px] flex items-center justify-center text-muted-foreground">{t("dashboard_loading_chart")}</div>;
        },
        ssr: false
    }
);

export default function DashboardClient({ initialShowOnboarding = false }: { initialShowOnboarding?: boolean }) {
    const { t } = useLanguage();
    const [showOnboarding, setShowOnboarding] = useState(initialShowOnboarding);
    const { metrics, chartData, topCampaigns, recentActivity, flyerCredits, isLoading } = useDashboardMetrics();

    const quickActions = [
        {
            title: t('dashboard_qa_create_title'),
            description: t('dashboard_qa_create_desc'),
            icon: Plus,
            href: "/dashboard/create",
            gradient: "from-purple-600 to-blue-600",
        },
        {
            title: t('dashboard_qa_branding_title'),
            description: t('dashboard_qa_branding_desc'),
            icon: Palette,
            href: "/dashboard/branding",
            gradient: "from-pink-600 to-purple-600",
        },
        {
            title: t('dashboard_qa_leads_title'),
            description: t('dashboard_qa_leads_desc'),
            icon: Users,
            href: "/dashboard/leads",
            gradient: "from-blue-600 to-cyan-600",
        },
    ];

    if (isLoading) {
        return (
            <div className="space-y-8 animate-pulse">
                {/* Header skeleton */}
                <div>
                    <div className="h-9 w-48 rounded-lg bg-muted/50" />
                    <div className="h-5 w-72 rounded-lg bg-muted/50 mt-2" />
                </div>
                {/* Stats skeleton — matches the 5-col grid below */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-[118px] rounded-xl bg-muted/50 border border-border/40" />
                    ))}
                </div>
                {/* Quick actions skeleton */}
                <div>
                    <div className="h-6 w-36 rounded-lg bg-muted/50 mb-4" />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-[88px] rounded-xl bg-muted/50 border border-border/40" />
                        ))}
                    </div>
                </div>
                {/* Chart + table skeleton */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="h-[420px] rounded-xl bg-muted/50 border border-border/40" />
                    <div className="h-[420px] rounded-xl bg-muted/50 border border-border/40" />
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <OnboardingModal show={showOnboarding} onComplete={() => setShowOnboarding(false)} />
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">{t('welcome')}</h1>
                <p className="text-muted-foreground mt-2">{t('dashboard_welcome')}</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                <Card className="bg-card border-border shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">{t('dashboard_stats_leads')}</CardTitle>
                        <Users className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">{metrics.totalLeads.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">{t('leads_subtitle')}</p>
                    </CardContent>
                </Card>

                <Card className="bg-card border-border shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">{t('dashboard_stats_active')}</CardTitle>
                        <Activity className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">{metrics.activeCampaigns}</div>
                        <p className="text-xs text-muted-foreground mt-1">{t('dashboard_stats_active')}</p>
                    </CardContent>
                </Card>

                <Card className="bg-card border-border shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">{t('dashboard_stats_views')}</CardTitle>
                        <Eye className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">{metrics.totalViews.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground mt-1">{t('dashboard_stats_views')}</p>
                    </CardContent>
                </Card>

                <Card className="bg-card border-border shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">{t('dashboard_stats_conversion')}</CardTitle>
                        <TrendingUp className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">{metrics.conversionRate.toFixed(1)}%</div>
                        <p className="text-xs text-muted-foreground mt-1">{t("dashboard_leads_views_ratio")}</p>
                    </CardContent>
                </Card>

                <Card className="bg-card border-border shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">{t('dashboard_stats_credits')}</CardTitle>
                        <Sparkles className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">{flyerCredits}</div>
                        <p className="text-xs text-muted-foreground mt-1">{t('dashboard_stats_credits')}</p>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">{t('dashboard_quick_actions')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {quickActions.map((action, i) => (
                        <Link key={i} href={action.href}>
                            <Card className="bg-card border-border hover:border-primary/50 transition-all cursor-pointer group h-full hover:shadow-md">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                                        <action.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{action.title}</h3>
                                        <p className="text-sm text-muted-foreground">{action.description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Charts and Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Leads Over Time Chart */}
                <Card className="bg-card border-border shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-foreground">{t('dashboard_chart_leads')}</CardTitle>
                        <p className="text-sm text-muted-foreground">{t('dashboard_chart_leads_desc')}</p>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <LeadsChart data={chartData} />
                        </div>
                    </CardContent>
                </Card>

                {/* Top Campaigns Table */}
                <Card className="bg-card border-border shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-foreground">{t('dashboard_top_campaigns')}</CardTitle>
                            <p className="text-sm text-muted-foreground">{t('campaigns_subtitle')}</p>
                        </div>
                        <Link href="/dashboard/campaigns">
                            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                                {t('campaigns_title')}
                            </Button>
                        </Link>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-border hover:bg-transparent">
                                        <TableHead className="text-muted-foreground">{t('campaigns_table_name')}</TableHead>
                                        <TableHead className="text-muted-foreground text-end">{t('dashboard_stats_views')}</TableHead>
                                        <TableHead className="text-muted-foreground text-end">{t('campaigns_table_status')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {topCampaigns.length === 0 ? (
                                        <TableRow className="border-border">
                                            <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                                                {t('campaigns_empty_title')}
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        topCampaigns.map((campaign) => (
                                            <TableRow key={campaign.id} className="border-border hover:bg-muted/50">
                                                <TableCell className="font-medium text-foreground">{campaign.name}</TableCell>
                                                <TableCell className="text-end text-muted-foreground">
                                                    {(campaign.views_count || 0).toLocaleString()}
                                                </TableCell>
                                                <TableCell className="text-end">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs font-medium ${campaign.status === "active"
                                                            ? "bg-green-500/10 text-green-500"
                                                            : "bg-yellow-500/10 text-yellow-500"
                                                            }`}
                                                    >
                                                        {campaign.status === "active"
                                                            ? t("campaigns_status_active")
                                                            : campaign.status === "paused"
                                                            ? t("campaigns_status_paused")
                                                            : t("campaigns_status_draft")}
                                                    </span>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <Card className="bg-card border-border shadow-sm">
                <CardHeader>
                    <CardTitle className="text-foreground">{t('dashboard_recent_activity')}</CardTitle>
                    <p className="text-sm text-muted-foreground">{t('leads_subtitle')}</p>
                </CardHeader>
                <CardContent>
                    {recentActivity.length === 0 ? (
                        <div className="text-center text-muted-foreground py-8">
                            {t('dashboard_no_activity')}
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {recentActivity.map((item) => (
                                <li key={item.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-foreground">
                                            {item.phone} {t('leads_table_prize')} {item.prize_won}
                                        </span>
                                        <span className="text-xs text-muted-foreground">{t("dashboard_lead_captured")}</span>
                                    </div>
                                    <span className="text-sm text-muted-foreground">{getRelativeTime(item.created_at)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
