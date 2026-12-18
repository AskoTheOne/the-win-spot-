"use client";

import { useEffect, useState } from "react";
import {
    getAllFlyerRequests,
    updateFlyerRequestStatus,
    type AdminFlyerRequest,
} from "@/app/actions/admin-flyer-requests";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, Download, Eye, FileImage, RefreshCw, Filter } from "lucide-react";
import { toast } from "sonner";
import QRCode from "react-qr-code";

export default function DesignRequestsPage() {
    const [requests, setRequests] = useState<AdminFlyerRequest[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [previewRequest, setPreviewRequest] = useState<AdminFlyerRequest | null>(null);
    const [updatingId, setUpdatingId] = useState<number | null>(null);

    // Completion Dialog State
    const [completionDialogOpen, setCompletionDialogOpen] = useState(false);
    const [completingRequest, setCompletingRequest] = useState<AdminFlyerRequest | null>(null);
    const [completionFile, setCompletionFile] = useState<File | null>(null);
    const [isCompleting, setIsCompleting] = useState(false);

    async function fetchRequests() {
        setIsLoading(true);
        const { requests: data, error } = await getAllFlyerRequests();
        if (error) {
            toast.error("Failed to load requests: " + error);
        }
        setRequests(data);
        setIsLoading(false);
    }

    useEffect(() => {
        fetchRequests();
    }, []);

    async function handleStatusChange(requestId: number, newStatus: "pending" | "working_on" | "completed" | "rejected") {
        setUpdatingId(requestId);
        const { success, error } = await updateFlyerRequestStatus(requestId, newStatus);
        if (success) {
            toast.success(`Status updated to ${newStatus}`);
            setRequests(prev =>
                prev.map(r => r.id === requestId ? { ...r, status: newStatus } : r)
            );
        } else {
            toast.error("Failed to update: " + error);
        }
        setUpdatingId(null);
    }

    async function handleDownloadLogo(logoUrl: string, campaignName: string) {
        try {
            const response = await fetch(logoUrl);
            if (!response.ok) throw new Error("Network response was not ok");
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = `logo-${campaignName.replace(/\s+/g, '-').toLowerCase()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Download failed:", error);
            window.open(logoUrl, '_blank');
        }
    }

    function handleDownloadQR(campaignId: number, campaignName: string) {
        const svg = document.getElementById(`qr-code-${campaignId}`);
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width * 2; // High res
            canvas.height = img.height * 2;
            ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

            const pngFile = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.download = `qr-code-${campaignName.replace(/\s+/g, "-").toLowerCase()}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };

        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    }

    const filteredRequests = statusFilter === "all"
        ? requests
        : requests.filter(r => r.status === statusFilter);

    const pendingCount = requests.filter(r => r.status === "pending").length;

    function StatusBadge({ status }: { status: string }) {
        switch (status) {
            case "pending":
                return <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20">Pending</Badge>;
            case "working_on":
                return <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20">Working On</Badge>;
            case "completed":
                return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">Completed</Badge>;
            case "rejected":
                return <Badge className="bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20">Rejected</Badge>;
            case "cancelled":
                return <Badge className="bg-muted text-muted-foreground border-border hover:bg-muted/80">Cancelled</Badge>;
            default:
                return <Badge>{status}</Badge>;
        }
    }

    function openCompletionDialog(request: AdminFlyerRequest) {
        setCompletingRequest(request);
        setCompletionFile(null);
        setCompletionDialogOpen(true);
    }

    async function handleCompleteRequest() {
        if (!completingRequest || !completionFile) return;

        setIsCompleting(true);
        try {
            // Initialize Supabase client for upload
            const supabase = (await import("@/lib/supabase/client")).createClient();
            const ext = completionFile.name.split('.').pop();
            const path = `${completingRequest.user_id}/${Date.now()}-design.${ext}`;

            // Upload file
            const { error: uploadError } = await supabase.storage
                .from("designs")
                .upload(path, completionFile, { upsert: true });

            if (uploadError) throw uploadError;

            // Get Public URL
            const { data: publicData } = supabase.storage.from("designs").getPublicUrl(path);
            const finalDesignUrl = publicData.publicUrl;

            // Update Status
            const { success, error } = await updateFlyerRequestStatus(
                completingRequest.id,
                "completed",
                finalDesignUrl
            );

            if (success) {
                toast.success("Request marked as completed!");
                setRequests(prev =>
                    prev.map(r => r.id === completingRequest.id ? {
                        ...r,
                        status: "completed",
                        final_design_url: finalDesignUrl
                    } : r)
                );
                setCompletionDialogOpen(false);
            } else {
                throw new Error(error);
            }
        } catch (error: any) {
            console.error("Completion error:", error);
            toast.error("Failed to complete request: " + (error.message || "Unknown error"));
        } finally {
            setIsCompleting(false);
        }
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Design Requests
                        {pendingCount > 0 && (
                            <Badge className="ms-3 bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20 text-sm">
                                {pendingCount} pending
                            </Badge>
                        )}
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        {requests.length} total request{requests.length !== 1 ? "s" : ""}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-muted-foreground" />
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[140px] bg-background border-input">
                                <SelectValue placeholder="Filter" />
                            </SelectTrigger>
                            <SelectContent className="bg-card border-border">
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="working_on">Working On</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button variant="outline" size="icon" onClick={fetchRequests} className="border-input">
                        <RefreshCw className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Table */}
            {filteredRequests.length === 0 ? (
                <Card className="p-12 text-center bg-card border-border">
                    <FileImage className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground">No design requests</h3>
                    <p className="text-muted-foreground mt-2">
                        {statusFilter !== "all" ? "No requests with this status." : "When users submit design requests, they'll appear here."}
                    </p>
                </Card>
            ) : (
                <Card className="border-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-border hover:bg-transparent">
                                    <TableHead className="text-muted-foreground">User / Business</TableHead>
                                    <TableHead className="text-muted-foreground">Campaign</TableHead>
                                    <TableHead className="text-muted-foreground">Domain</TableHead>
                                    <TableHead className="text-muted-foreground">Logo</TableHead>
                                    <TableHead className="text-muted-foreground">Status</TableHead>
                                    <TableHead className="text-muted-foreground">Date</TableHead>
                                    <TableHead className="text-muted-foreground text-end">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredRequests.map((req) => (
                                    <TableRow key={req.id} className="border-border hover:bg-muted/50">
                                        <TableCell>
                                            <div>
                                                <p className="font-medium text-foreground">{req.business_name}</p>
                                                <p className="text-xs text-muted-foreground">{req.user_email}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-foreground">{req.campaign_name}</TableCell>
                                        <TableCell className="text-foreground">{req.business_domain || "—"}</TableCell>
                                        <TableCell>
                                            {req.logo_url ? (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded border border-border overflow-hidden bg-muted">
                                                        <img src={req.logo_url} alt="Logo" className="w-full h-full object-contain" />
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-7 w-7"
                                                        onClick={() => handleDownloadLogo(req.logo_url!, req.campaign_name)}
                                                    >
                                                        <Download className="w-3 h-3" />
                                                    </Button>
                                                </div>
                                            ) : (
                                                <span className="text-muted-foreground text-sm">None</span>
                                            )}
                                        </TableCell>
                                        <TableCell><StatusBadge status={req.status} /></TableCell>
                                        <TableCell className="text-muted-foreground text-sm">
                                            {new Date(req.created_at).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-end">
                                            <div className="flex items-center gap-2 justify-end">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() => setPreviewRequest(req)}
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                                {req.status === "pending" && (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            className="bg-blue-600 hover:bg-blue-700 text-white h-8"
                                                            onClick={() => handleStatusChange(req.id, "working_on")}
                                                            disabled={updatingId === req.id}
                                                        >
                                                            Start Working
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            className="bg-green-600 hover:bg-green-700 text-white h-8"
                                                            onClick={() => openCompletionDialog(req)}
                                                            disabled={updatingId === req.id}
                                                        >
                                                            Complete
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="border-red-500/30 text-red-500 hover:bg-red-500/10 h-8"
                                                            onClick={() => handleStatusChange(req.id, "rejected")}
                                                            disabled={updatingId === req.id}
                                                        >
                                                            Reject
                                                        </Button>
                                                    </>
                                                )}
                                                {req.status === "working_on" && (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            className="bg-green-600 hover:bg-green-700 text-white h-8"
                                                            onClick={() => openCompletionDialog(req)}
                                                            disabled={updatingId === req.id}
                                                        >
                                                            Complete
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="border-input h-8"
                                                            onClick={() => handleStatusChange(req.id, "pending")}
                                                            disabled={updatingId === req.id}
                                                        >
                                                            Reset to Pending
                                                        </Button>
                                                    </>
                                                )}
                                                {(req.status === "completed" || req.status === "rejected") && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="border-input h-8"
                                                        onClick={() => handleStatusChange(req.id, "pending")}
                                                        disabled={updatingId === req.id}
                                                    >
                                                        Re-open
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </Card>
            )}

            {/* Request Detail Dialog */}
            <Dialog open={!!previewRequest} onOpenChange={() => setPreviewRequest(null)}>
                <DialogContent className="bg-card border-border text-foreground max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <FileImage className="w-5 h-5 text-pink-500" />
                            Request Details
                        </DialogTitle>
                    </DialogHeader>
                    {previewRequest && (
                        <div className="space-y-4 py-2">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-muted-foreground">Business</p>
                                    <p className="font-medium text-foreground">{previewRequest.business_name}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Email</p>
                                    <p className="font-medium text-foreground">{previewRequest.user_email}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Campaign</p>
                                    <p className="font-medium text-foreground">{previewRequest.campaign_name}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Domain</p>
                                    <p className="font-medium text-foreground">{previewRequest.business_domain || "Not specified"}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Status</p>
                                    <StatusBadge status={previewRequest.status} />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Date</p>
                                    <p className="font-medium text-foreground">
                                        {new Date(previewRequest.created_at).toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            {previewRequest.description && (
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1">Description</p>
                                    <p className="text-foreground bg-muted/50 rounded-lg p-3 text-sm border border-border">
                                        {previewRequest.description}
                                    </p>
                                </div>
                            )}

                            {previewRequest.logo_url && (
                                <div>
                                    <p className="text-xs text-muted-foreground mb-2">Logo</p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 rounded-lg border border-border overflow-hidden bg-muted">
                                            <img
                                                src={previewRequest.logo_url}
                                                alt="Logo"
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="border-input"
                                            onClick={() => handleDownloadLogo(previewRequest.logo_url!, previewRequest.campaign_name)}
                                        >
                                            <Download className="w-4 h-4 me-2" />
                                            Download Logo
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {/* Final Design Section */}
                            {previewRequest.final_design_url && (
                                <div className="pt-4 border-t border-border mt-4">
                                    <p className="text-xs text-muted-foreground mb-2">Final Design</p>
                                    <Button
                                        className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                                        onClick={() => window.open(previewRequest.final_design_url!, '_blank')}
                                    >
                                        <Download className="w-4 h-4 me-2" />
                                        Download Final Design
                                    </Button>
                                </div>
                            )}

                            {/* QR Code Section */}
                            <div>
                                <p className="text-xs text-muted-foreground mb-2">Game QR Code</p>
                                <div className="bg-white p-4 rounded-lg border border-border w-fit">
                                    <div className="h-32 w-32">
                                        <QRCode
                                            id={`qr-code-${previewRequest.campaign_id}`}
                                            value={`${typeof window !== 'undefined' ? window.location.origin : ''}/play/${previewRequest.campaign_id}`}
                                            size={256}
                                            style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                            viewBox={`0 0 256 256`}
                                        />
                                    </div>
                                </div>
                                <div className="mt-2 flex items-center justify-between">
                                    <p className="text-xs text-muted-foreground">
                                        Links to: <span className="font-mono">{`${typeof window !== 'undefined' ? window.location.origin : ''}/play/${previewRequest.campaign_id}`}</span>
                                    </p>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleDownloadQR(previewRequest.campaign_id, previewRequest.campaign_name)}
                                        className="h-8"
                                    >
                                        <Download className="w-3 h-3 me-2" />
                                        Download QR
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Completion Dialog */}
            <Dialog open={completionDialogOpen} onOpenChange={setCompletionDialogOpen}>
                <DialogContent className="bg-card border-border text-foreground">
                    <DialogHeader>
                        <DialogTitle>Complete Request</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <p className="text-sm text-muted-foreground">
                            Upload the final design for <strong>{completingRequest?.business_name}</strong>.
                            This will mark the request as completed and notify the user.
                        </p>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Final Design File</label>
                            <input
                                type="file"
                                onChange={(e) => setCompletionFile(e.target.files?.[0] || null)}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={() => setCompletionDialogOpen(false)}>Cancel</Button>
                        <Button
                            onClick={handleCompleteRequest}
                            disabled={!completionFile || isCompleting}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            {isCompleting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Upload & Complete"}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
