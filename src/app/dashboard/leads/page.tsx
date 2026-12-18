"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Download, Search, Filter, Loader2, Users } from "lucide-react";
import { toast } from "sonner";
import { useLeads } from "@/hooks/useLeads";
import { exportLeadsToCSV, downloadCSV } from "@/utils/csv.utils";
import { formatDateWithTime } from "@/utils/date.utils";
import { useLanguage } from "@/context/LanguageContext";

export default function LeadsPage() {
    const { t } = useLanguage();
    const {
        filteredLeads,
        isLoading,
        isLoadingMore,
        searchQuery,
        setSearchQuery,
        gameFilter,
        setGameFilter,
        uniqueGames,
        loadMore,
        hasMore,
        total,
    } = useLeads();

    // Export to CSV
    function exportToCSV() {
        if (filteredLeads.length === 0) {
            toast.error(t('leads_toast_no_leads'));
            return;
        }

        const csvContent = exportLeadsToCSV(filteredLeads);
        const filename = `leads_${new Date().toISOString().split("T")[0]}.csv`;
        downloadCSV(csvContent, filename);
        toast.success(t('leads_toast_exported'));
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">{t('leads_title')}</h1>
                    <p className="text-muted-foreground mt-1">
                        {filteredLeads.length}{total > filteredLeads.length ? ` ${t('leads_of')} ${total}` : ""} {t('leads_subtitle')}
                    </p>
                </div>
                <Button
                    onClick={exportToCSV}
                    variant="outline"
                    className="border-input text-foreground hover:bg-muted"
                >
                    <Download className="w-4 h-4 me-2" />
                    {t('leads_export_button')}
                </Button>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder={t('leads_search_placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="ps-10 bg-background border-input text-foreground placeholder:text-muted-foreground"
                    />
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="border-input text-foreground hover:bg-muted">
                            <Filter className="w-4 h-4 me-2" />
                            {gameFilter || t('leads_filter_game')}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                        <DropdownMenuItem
                            onClick={() => setGameFilter(null)}
                            className="cursor-pointer"
                        >
                            {t('leads_filter_all')}
                        </DropdownMenuItem>
                        {uniqueGames.map((game) => (
                            <DropdownMenuItem
                                key={game}
                                onClick={() => setGameFilter(game)}
                                className="cursor-pointer"
                            >
                                {game}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Table */}
            <div className="rounded-xl border border-border overflow-hidden bg-card">
                {isLoading ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
                    </div>
                ) : filteredLeads.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <Users className="w-12 h-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">{t('leads_empty_title')}</h3>
                        <p className="text-muted-foreground">
                            {searchQuery || gameFilter ? t('leads_empty_desc').split('.')[0] : t('leads_empty_desc')}
                        </p>
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow className="border-border hover:bg-transparent">
                                <TableHead className="text-muted-foreground font-medium">{t('leads_table_phone')}</TableHead>
                                <TableHead className="text-muted-foreground font-medium">{t('leads_table_prize')}</TableHead>
                                <TableHead className="text-muted-foreground font-medium">{t('leads_table_game')}</TableHead>
                                <TableHead className="text-muted-foreground font-medium">{t('leads_table_date')}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredLeads.map((lead) => (
                                <TableRow key={lead.id} className="border-border hover:bg-muted/50">
                                    <TableCell className="font-mono text-foreground">{lead.phone}</TableCell>
                                    <TableCell className="text-muted-foreground">{lead.prize_won || "-"}</TableCell>
                                    <TableCell className="text-muted-foreground">{lead.game_played || "-"}</TableCell>
                                    <TableCell className="text-muted-foreground text-sm">{formatDateWithTime(lead.created_at)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </div>

            {/* Load More */}
            {hasMore && (
                <div className="flex justify-center pt-2">
                    <Button
                        variant="outline"
                        onClick={loadMore}
                        disabled={isLoadingMore}
                        className="border-input text-foreground hover:bg-muted"
                    >
                        {isLoadingMore ? (
                            <>
                                <Loader2 className="w-4 h-4 me-2 animate-spin" />
                                {t('leads_loading')}
                            </>
                        ) : (
                            `${t('leads_load_more')} (${filteredLeads.length} ${t('leads_of')} ${total})`
                        )}
                    </Button>
                </div>
            )}
        </div>
    );
}