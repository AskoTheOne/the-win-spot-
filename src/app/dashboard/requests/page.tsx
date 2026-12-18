"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Loader2,
    Download,
    FileImage,
    Sparkles,
    Calendar,
    ExternalLink
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getUserFlyerRequests, cancelFlyerRequest } from "@/app/actions/user-flyer-requests";
import type { FlyerRequest } from "@/types";
import { formatDate } from "@/utils/date.utils";
import { useLanguage } from "@/context/LanguageContext";

export default function DesignRequestsPage() {
    const { t } = useLanguage();
    const [requests, setRequests] = useState<FlyerRequest[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchRequests() {
            setIsLoading(true);
            const { requests: data, error } = await getUserFlyerRequests();
            if (error) {
                toast.error(t("requests_toast_load_failed"));
                console.error(error);
            }
            setRequests(data);
            setIsLoading(false);
        }
        fetchRequests();
    }, [t]);

    function StatusBadge({ status }: { status: string }) {
        switch (status) {
            case "pending":
                return <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20">{t("requests_status_pending")}</Badge>;
            case "working_on":
                return <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20">{t("requests_status_working")}</Badge>;
            case "completed":
                return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">{t("requests_status_completed")}</Badge>;
            case "rejected":
                return <Badge className="bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20">{t("requests_status_rejected")}</Badge>;
            case "cancelled":
                return <Badge className="bg-muted text-muted-foreground border-border hover:bg-muted/80">{t("requests_status_cancelled")}</Badge>;
            default:
                return <Badge className="bg-muted text-muted-foreground border-border">{t("requests_status_unknown")}</Badge>;
        }
    }

    const [requestToCancel, setRequestToCancel] = useState<string | null>(null);

    async function handleCancel() {
        if (!requestToCancel) return;

        const { success, error } = await cancelFlyerRequest(requestToCancel);
        if (success) {
            toast.success(t("requests_toast_cancelled"));
            // Update local state to show as cancelled instead of removing
            setRequests(prev => prev.map(r =>
                r.id === requestToCancel ? { ...r, status: "cancelled" } : r
            ));
        } else {
            toast.error(t("requests_toast_cancel_failed") + error);
        }
        setRequestToCancel(null);
    }

    async function handleDownload(url: string, filename: string) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("Network response was not ok");
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Download failed:", error);
            // Fallback
            window.open(url, '_blank');
        }
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-foreground">{t("requests_title")}</h1>
                <p className="text-muted-foreground mt-1">{t("requests_subtitle")}</p>
            </div>

            {/* Content */}
            {isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
                </div>
            ) : requests.length === 0 ? (
                /* Empty State */
                <Card className="rounded-xl border border-border overflow-hidden bg-card text-center p-12">
                    <div className="flex flex-col items-center justify-center">
                        <Sparkles className="w-12 h-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">{t("requests_empty_title")}</h3>
                        <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                            {t("requests_empty_desc")}
                        </p>
                        <Link href="/dashboard/campaigns">
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                                {t("requests_view_campaigns_btn")}
                            </Button>
                        </Link>
                    </div>
                </Card>
            ) : (
                <Card className="rounded-xl border border-border overflow-hidden bg-card">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-border hover:bg-transparent">
                                    <TableHead className="text-muted-foreground">{t("requests_table_campaign")}</TableHead>
                                    <TableHead className="text-muted-foreground">{t("requests_table_domain")}</TableHead>
                                    <TableHead className="text-muted-foreground">{t("requests_table_status")}</TableHead>
                                    <TableHead className="text-muted-foreground">{t("requests_table_submitted")}</TableHead>
                                    <TableHead className="text-muted-foreground text-end">{t("requests_table_final_design")}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {requests.map((req) => (
                                    <TableRow key={req.id} className="border-border hover:bg-muted/50">
                                        <TableCell>
                                            <div className="font-medium text-foreground">{req.campaign_name}</div>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {req.business_domain || "—"}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge status={req.status} />
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-3 h-3" />
                                                {formatDate(req.created_at || "")}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-end">
                                            {req.status === "pending" && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="border-red-500/20 text-red-500 hover:bg-red-500/10 hover:text-red-600 h-8"
                                                    onClick={() => {
                                                        if (req.id !== undefined) setRequestToCancel(req.id);
                                                    }}
                                                >
                                                    {t("requests_action_cancel")}
                                                </Button>
                                            )}
                                            {req.status === "completed" && req.final_design_url ? (
                                                <Button
                                                    size="sm"
                                                    className="bg-purple-600 hover:bg-purple-700 text-white"
                                                    onClick={() => handleDownload(req.final_design_url!, `design-${(req.campaign_name ?? 'campaign').replace(/\s+/g, '-').toLowerCase()}.pdf`)}
                                                >
                                                    <Download className="w-4 h-4 me-2" />
                                                    {t("requests_action_download")}
                                                </Button>
                                            ) : req.status === "completed" ? (
                                                <span className="text-sm text-muted-foreground italic">{t("requests_file_unavailable")}</span>
                                            ) : req.status !== "pending" && (
                                                <span className="text-sm text-muted-foreground">—</span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </Card>
            )}

            <AlertDialog open={!!requestToCancel} onOpenChange={(open) => !open && setRequestToCancel(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t("requests_dialog_title")}</AlertDialogTitle>
                        <AlertDialogDescription>
                            {t("requests_dialog_desc")}
                            <br /><br />
                            <strong>{t("requests_dialog_refund_note")}</strong>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>{t("requests_dialog_keep")}</AlertDialogCancel>
                        <AlertDialogAction onClick={handleCancel} className="bg-red-600 hover:bg-red-700">
                            {t("requests_dialog_yes_cancel")}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
