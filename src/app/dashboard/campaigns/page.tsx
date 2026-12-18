"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import QRCode from "react-qr-code";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Loader2, MoreHorizontal, Pencil, Pause, Play, Trash2, Gamepad2, Eye, QrCode, Copy, Download, FileImage, Check, Sparkles, Upload, Palette } from "lucide-react";
import { toast } from "sonner";
import { useCampaigns } from "@/hooks/useCampaigns";
import { CampaignService } from "@/services/campaigns.service";
import { ProfilesService } from "@/services/profiles.service";
import { FlyerRequestsService } from "@/services/flyer-requests.service";
import { formatDate } from "@/utils/date.utils";
import type { Campaign } from "@/types";

import { useLanguage } from "@/context/LanguageContext";

// Get the base URL for game links
const BASE_URL = process.env.NEXT_PUBLIC_APP_URL
  || (typeof window !== 'undefined' ? window.location.origin : "");

export default function CampaignsPage() {
    const { t } = useLanguage();
    const { campaigns, isLoading, refetch } = useCampaigns();
    const searchParams = useSearchParams();
    const router = useRouter();

    // Edit Dialog State
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
    const [editName, setEditName] = useState("");

    // Delete Dialog State
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deletingCampaign, setDeletingCampaign] = useState<Campaign | null>(null);

    // Assets Dialog State
    const [assetsDialogOpen, setAssetsDialogOpen] = useState(false);
    const [assetsCampaign, setAssetsCampaign] = useState<Campaign | null>(null);
    const [linkCopied, setLinkCopied] = useState(false);
    const [userCredits, setUserCredits] = useState<number | null>(null);
    const [isRequestingFlyer, setIsRequestingFlyer] = useState(false);
    const [flyerRequestSent, setFlyerRequestSent] = useState(false);

    // Design Request Form State
    const [designFormOpen, setDesignFormOpen] = useState(false);
    const [designCampaign, setDesignCampaign] = useState<Campaign | null>(null);
    const [designLogoFile, setDesignLogoFile] = useState<File | null>(null);
    const [designLogoPreview, setDesignLogoPreview] = useState<string | null>(null);
    const [designDomain, setDesignDomain] = useState("");
    const [designDomainOther, setDesignDomainOther] = useState("");
    const [designDescription, setDesignDescription] = useState("");
    const [designCredits, setDesignCredits] = useState<number>(0);
    const [useCustomLogo, setUseCustomLogo] = useState(false);
    const [isSubmittingDesign, setIsSubmittingDesign] = useState(false);

    // Flyer credits for quick-action buttons
    const [flyerCredits, setFlyerCredits] = useState<number | null>(null);

    // Fetch flyer credits on mount
    useEffect(() => {
        ProfilesService.getCredits()
            .then(setFlyerCredits)
            .catch(() => setFlyerCredits(0));
    }, []);

    // Pause Dialog State
    const [pauseDialogOpen, setPauseDialogOpen] = useState(false);
    const [campaignToPause, setCampaignToPause] = useState<Campaign | null>(null);

    const DOMAIN_OPTIONS = [
        { value: "Restaurant", label: t("domain_restaurant") },
        { value: "Café", label: t("domain_cafe") },
        { value: "Retail", label: t("domain_retail") },
        { value: "Beauty / Spa", label: t("domain_beauty") },
        { value: "Fitness", label: t("domain_fitness") },
        { value: "Real Estate", label: t("domain_real_estate") },
        { value: "Other", label: t("domain_other") },
    ];

    // Auto-popup trigger: detect ?newCampaign=ID after campaign creation
    useEffect(() => {
        const newCampaignId = searchParams.get("newCampaign");
        if (newCampaignId && campaigns.length > 0) {
            const campaign = campaigns.find(c => String(c.id) === newCampaignId);
            if (campaign) {
                openDesignForm(campaign);
                // Clear the query param
                router.replace("/dashboard/campaigns", { scroll: false });
            }
        }
    }, [searchParams, campaigns]);


    // Status Badge Component
    function StatusBadge({ status }: { status: string }) {
        switch (status) {
            case "active":
                return <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 hover:bg-green-500/20">{t('campaigns_status_active')}</Badge>;
            case "paused":
                return <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20 hover:bg-yellow-500/20">{t('campaigns_status_paused')}</Badge>;
            default:
                return <Badge className="bg-muted text-muted-foreground border-border hover:bg-muted/80">{t('campaigns_status_badge_draft')}</Badge>;
        }
    }

    // Toggle Status
    async function toggleStatus(campaign: Campaign, newStatus: "active" | "paused") {
        try {
            await CampaignService.updateStatus(campaign.id, newStatus);
            toast.success(t('campaigns_toast_status_updated').replace('{status}', newStatus === "active" ? t('campaigns_resumed') : t('campaigns_paused_word')));
            refetch();
        } catch (error) {
            toast.error(t('campaigns_toast_status_failed'));
        }
    }

    // Open Edit Dialog
    function openEditDialog(campaign: Campaign) {
        setEditingCampaign(campaign);
        setEditName(campaign.name);
        setEditDialogOpen(true);
    }

    // Save Edit
    async function handleSaveEdit() {
        if (!editingCampaign) return;

        try {
            await CampaignService.updateName(editingCampaign.id, editName);
            toast.success(t('campaigns_toast_renamed'));
            setEditDialogOpen(false);
            refetch();
        } catch (error) {
            toast.error(t('campaigns_toast_rename_failed'));
        }
    }

    // Open Delete Dialog
    function openDeleteDialog(campaign: Campaign) {
        setDeletingCampaign(campaign);
        setDeleteDialogOpen(true);
    }

    // Confirm Delete
    async function handleConfirmDelete() {
        if (!deletingCampaign) return;

        try {
            await CampaignService.delete(deletingCampaign.id);
            toast.success(t('campaigns_toast_deleted'));
            setDeleteDialogOpen(false);
            refetch();
        } catch (error) {
            toast.error(t('campaigns_toast_delete_failed'));
        }
    }

    // Open Assets Dialog
    async function openAssetsDialog(campaign: Campaign) {
        setAssetsCampaign(campaign);
        setAssetsDialogOpen(true);
        setLinkCopied(false);
        setFlyerRequestSent(false);
        setUserCredits(null);

        try {
            const credits = await ProfilesService.getCredits();
            setUserCredits(credits);
        } catch (error) {
            console.error("Failed to fetch credits:", error);
        }
    }

    // Copy Link to Clipboard
    const handleCopyLink = useCallback(async () => {
        if (!assetsCampaign) return;
        const url = `${BASE_URL}/play/${assetsCampaign.id}`;
        await navigator.clipboard.writeText(url);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
        toast.success(t('campaigns_toast_copied'));
    }, [assetsCampaign]);

    // Download QR Code as PNG
    const handleDownloadQR = useCallback(() => {
        if (!assetsCampaign) return;

        const svg = document.getElementById("campaign-qr-code");
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width * 2;
            canvas.height = img.height * 2;
            ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

            const pngFile = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.download = `qr-code-${assetsCampaign.name.replace(/\s+/g, "-").toLowerCase()}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };

        img.src = "data:image/svg+xml;base64," + btoa(svgData);
        toast.success(t('campaigns_toast_qr_downloaded'));
    }, [assetsCampaign]);

    // Request Flyer Design (simple legacy flow — now replaced by design form)
    const handleRequestFlyer = useCallback(async () => {
        if (!assetsCampaign || userCredits === null || userCredits <= 0) return;
        // Open the design form instead
        openDesignForm(assetsCampaign);
    }, [assetsCampaign, userCredits]);

    // Open Design Request Form
    function openDesignForm(campaign: Campaign) {
        setDesignCampaign(campaign);
        setDesignLogoFile(null);
        setDesignLogoPreview(null);

        // potential issue: branding_override could be a string. 
        // Safely extract logo url
        // Safely extract logo url form override or preset
        let existingLogo = null;
        if (campaign.branding_override && typeof campaign.branding_override === 'object' && campaign.branding_override.logo_url) {
            existingLogo = campaign.branding_override.logo_url;
        } else if (campaign.brand_preset && campaign.brand_preset.logo_url) {
            existingLogo = campaign.brand_preset.logo_url;
        }

        // If campaign has a logo, default to using it (useCustomLogo = false)
        // If not, they must upload one (effectively "custom" or just "upload")
        setUseCustomLogo(!existingLogo);

        setDesignDomain("");
        setDesignDomainOther("");
        setDesignDescription("");
        setIsSubmittingDesign(false);
        setDesignFormOpen(true);

        ProfilesService.getCredits().then(setDesignCredits).catch(console.error);
    }

    // Handle Logo File Change
    function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            setDesignLogoFile(file);
            const reader = new FileReader();
            reader.onload = (ev) => setDesignLogoPreview(ev.target?.result as string);
            reader.readAsDataURL(file);
        }
    }

    // Submit Design Request
    async function handleSubmitDesignRequest() {
        if (!designCampaign || designCredits <= 0) return;
        if (!designDomain) {
            toast.error(t('campaigns_toast_select_domain'));
            return;
        }
        if (designDomain === "Other" && !designDomainOther.trim()) {
            toast.error(t('campaigns_toast_specify_domain'));
            return;
        }

        setIsSubmittingDesign(true);

        try {
            const supabase = (await import("@/lib/supabase/client")).createClient();
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            // Upload logo if provided OR use existing
            let logoUrl: string | null = null;

            if (useCustomLogo) {
                if (designLogoFile) {
                    const ext = designLogoFile.name.split('.').pop();
                    const path = `design-requests/${user.id}/${Date.now()}.${ext}`;
                    const { error: uploadError } = await supabase.storage
                        .from("logos")
                        .upload(path, designLogoFile, { upsert: true });
                    if (uploadError) {
                        console.error("Logo upload error:", uploadError);
                    } else {
                        const { data: publicData } = supabase.storage.from("logos").getPublicUrl(path);
                        logoUrl = publicData.publicUrl;
                    }
                }
            } else {
                if (designCampaign.branding_override && typeof designCampaign.branding_override === 'object' && designCampaign.branding_override.logo_url) {
                    logoUrl = designCampaign.branding_override.logo_url;
                } else if (designCampaign.brand_preset && designCampaign.brand_preset.logo_url) {
                    logoUrl = designCampaign.brand_preset.logo_url;
                }
            }

            const finalDomain = designDomain === "Other" ? designDomainOther.trim() : designDomain;

            await FlyerRequestsService.create({
                user_id: user.id,
                campaign_id: designCampaign.id,
                campaign_name: designCampaign.name,
                logo_url: logoUrl,
                business_domain: finalDomain,
                description: designDescription.trim() || null,
            });

            await ProfilesService.deductCredits(1);
            setDesignCredits((prev) => Math.max(prev - 1, 0));
            setDesignFormOpen(false);
            toast.success(t('campaigns_toast_req_submitted'));
        } catch (error: any) {
            console.error("Error submitting design request:", error);
            toast.error(t('campaigns_toast_req_failed') + (error?.message || error?.error_description || "Unknown error"));
        } finally {
            setIsSubmittingDesign(false);
        }
    }


    // Campaign Card for Mobile
    function CampaignCard({ campaign }: { campaign: Campaign }) {
        return (
            <Card className="bg-card border-border shadow-sm">
                <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground truncate">
                                <Link href={`/dashboard/campaigns/${campaign.id}`} className="hover:text-primary transition-colors">
                                    {campaign.name}
                                </Link>
                            </h3>
                            <p className="text-sm text-muted-foreground capitalize">{campaign.game_type?.replace("_", " ") || "Spin to Win"}</p>
                        </div>
                        <div className="flex items-center gap-1 ms-2">
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground h-8 w-8" asChild>
                                <Link href={`/play/${campaign.id}`} target="_blank">
                                    <Eye className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-muted-foreground hover:text-foreground h-8 w-8"
                                onClick={() => openAssetsDialog(campaign)}
                            >
                                <QrCode className="w-4 h-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                title={flyerCredits === null ? t('campaigns_credits_loading') : flyerCredits > 0 ? t(flyerCredits === 1 ? 'campaigns_credit_remaining' : 'campaigns_credits_remaining').replace('{credits}', flyerCredits === Infinity ? '∞' : flyerCredits.toString()) : t('campaigns_credits_none')}
                                className={`h-8 w-8 ${
                                    flyerCredits !== null && flyerCredits > 0
                                        ? "text-muted-foreground hover:text-pink-500"
                                        : "text-muted-foreground/40 cursor-not-allowed"
                                }`}
                                disabled={flyerCredits === null || flyerCredits <= 0}
                                onClick={() => openDesignForm(campaign)}
                            >
                                <Palette className="w-4 h-4" />
                            </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground h-8 w-8">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                                    <DropdownMenuItem
                                        onClick={() => openAssetsDialog(campaign)}
                                        className="cursor-pointer"
                                    >
                                        <QrCode className="w-4 h-4 me-2" />
                                        {t('campaigns_dropdown_view_assets')}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() => {
                                            if (flyerCredits !== null && flyerCredits > 0) {
                                                openDesignForm(campaign);
                                            }
                                        }}
                                        disabled={flyerCredits === null || flyerCredits <= 0}
                                        className={`cursor-pointer ${flyerCredits !== null && flyerCredits <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        <Palette className="w-4 h-4 me-2" />
                                        {t('campaigns_dropdown_req_design')}
                                        {flyerCredits !== null && flyerCredits <= 0 && (
                                            <span className="ms-auto text-xs text-muted-foreground">{t('campaigns_dropdown_no_credits')}</span>
                                        )}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            if (campaign.status === "active") {
                                                e.preventDefault();
                                                setCampaignToPause(campaign);
                                                setPauseDialogOpen(true);
                                                return;
                                            }
                                            router.push(`/dashboard/edit/${campaign.id}`);
                                        }}
                                        className="cursor-pointer"
                                    >
                                        <Pencil className="w-4 h-4 me-2" />
                                        {t('campaigns_dropdown_edit')}
                                    </DropdownMenuItem>
                                    {campaign.status === "active" ? (
                                        <DropdownMenuItem
                                            onClick={() => toggleStatus(campaign, "paused")}
                                            className="cursor-pointer"
                                        >
                                            <Pause className="w-4 h-4 me-2" />
                                            {t('campaigns_dropdown_pause')}
                                        </DropdownMenuItem>
                                    ) : (
                                        <DropdownMenuItem
                                            onClick={() => toggleStatus(campaign, "active")}
                                            className="cursor-pointer"
                                        >
                                            <Play className="w-4 h-4 me-2" />
                                            {t('campaigns_dropdown_resume')}
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuSeparator className="bg-border" />
                                    <DropdownMenuItem
                                        onClick={() => openDeleteDialog(campaign)}
                                        className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                                    >
                                        <Trash2 className="w-4 h-4 me-2" />
                                        {t('campaigns_dropdown_delete')}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div className="flex items-center gap-4">
                            <StatusBadge status={campaign.status || "draft"} />
                            <span className="text-sm text-muted-foreground">{(campaign as any).leads_count || 0} {t('leads_subtitle')}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{formatDate(campaign.created_at)}</span>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">{t('campaigns_title')}</h1>
                    <p className="text-muted-foreground mt-1">{t('campaigns_subtitle')}</p>
                </div>
                <Link href="/dashboard/create">
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                        <Plus className="w-4 h-4 me-2" />
                        {t('campaigns_new_button')}
                    </Button>
                </Link>
            </div>

            {/* Loading State */}
            {isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
                </div>
            ) : campaigns.length === 0 ? (
                /* Empty State */
                <div className="rounded-xl border border-border overflow-hidden bg-card text-center">
                    <div className="flex flex-col items-center justify-center py-20">
                        <Gamepad2 className="w-12 h-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">{t('campaigns_empty_title')}</h3>
                        <p className="text-muted-foreground mb-6">{t('campaigns_empty_desc')}</p>
                        <Link href="/dashboard/create">
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                                <Plus className="w-4 h-4 me-2" />
                                {t('campaigns_new_button')}
                            </Button>
                        </Link>
                    </div>
                </div>
            ) : (
                <>
                    {/* Mobile Card Stack */}
                    <div className="md:hidden space-y-4">
                        {campaigns.map((campaign) => (
                            <CampaignCard key={campaign.id} campaign={campaign} />
                        ))}
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block rounded-xl border border-border overflow-hidden bg-card">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-border hover:bg-transparent">
                                        <TableHead className="text-muted-foreground">{t('campaigns_table_name')}</TableHead>
                                        <TableHead className="text-muted-foreground">{t('campaigns_table_type')}</TableHead>
                                        <TableHead className="text-muted-foreground">{t('campaigns_table_status')}</TableHead>
                                        <TableHead className="text-muted-foreground">{t('campaigns_table_leads')}</TableHead>
                                        <TableHead className="text-muted-foreground">{t('campaigns_table_created')}</TableHead>
                                        <TableHead className="text-muted-foreground text-end">{t('campaigns_table_actions')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {campaigns.map((campaign) => (
                                        <TableRow key={campaign.id} className="border-border hover:bg-muted/50">
                                            <TableCell className="font-medium text-foreground">
                                                <Link href={`/dashboard/campaigns/${campaign.id}`} className="hover:text-primary transition-colors">
                                                    {campaign.name}
                                                </Link>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground capitalize">{campaign.game_type?.replace("_", " ") || "Spin to Win"}</TableCell>
                                            <TableCell>
                                                <StatusBadge status={campaign.status || "draft"} />
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">{(campaign as any).leads_count || 0}</TableCell>
                                            <TableCell className="text-muted-foreground">{formatDate(campaign.created_at)}</TableCell>
                                            <TableCell className="text-end">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" asChild>
                                                        <Link href={`/play/${campaign.id}`} target="_blank">
                                                            <Eye className="w-5 h-5" />
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="text-muted-foreground hover:text-foreground"
                                                        onClick={() => openAssetsDialog(campaign)}
                                                    >
                                                        <QrCode className="w-5 h-5" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title={flyerCredits === null ? t('campaigns_credits_loading') : flyerCredits > 0 ? t(flyerCredits === 1 ? 'campaigns_credit_remaining' : 'campaigns_credits_remaining').replace('{credits}', flyerCredits === Infinity ? '∞' : flyerCredits.toString()) : t('campaigns_credits_none')}
                                                        className={`${
                                                            flyerCredits !== null && flyerCredits > 0
                                                                ? "text-muted-foreground hover:text-pink-500"
                                                                : "text-muted-foreground/40 cursor-not-allowed"
                                                        }`}
                                                        disabled={flyerCredits === null || flyerCredits <= 0}
                                                        onClick={() => openDesignForm(campaign)}
                                                    >
                                                        <Palette className="w-5 h-5" />
                                                    </Button>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                                                                <MoreHorizontal className="w-5 h-5" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                                                            <DropdownMenuItem
                                                                onClick={() => openAssetsDialog(campaign)}
                                                                className="cursor-pointer"
                                                            >
                                                                <QrCode className="w-4 h-4 me-2" />
                                                                View Assets
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => {
                                                                    if (flyerCredits !== null && flyerCredits > 0) {
                                                                        openDesignForm(campaign);
                                                                    }
                                                                }}
                                                                disabled={flyerCredits === null || flyerCredits <= 0}
                                                                className={`cursor-pointer ${flyerCredits !== null && flyerCredits <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                            >
                                                                <Palette className="w-4 h-4 me-2" />
                                                                Request Design
                                                                {flyerCredits !== null && flyerCredits <= 0 && (
                                                                    <span className="ms-auto text-xs text-muted-foreground">No credits</span>
                                                                )}
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={(e) => {
                                                                    if (campaign.status === "active") {
                                                                        e.preventDefault();
                                                                        setCampaignToPause(campaign);
                                                                        setPauseDialogOpen(true);
                                                                        return;
                                                                    }
                                                                    router.push(`/dashboard/edit/${campaign.id}`);
                                                                }}
                                                                className="cursor-pointer"
                                                            >
                                                                <Pencil className="w-4 h-4 me-2" />
                                                                Edit Campaign
                                                            </DropdownMenuItem>
                                                            {campaign.status === "active" ? (
                                                                <DropdownMenuItem
                                                                    onClick={() => toggleStatus(campaign, "paused")}
                                                                    className="cursor-pointer"
                                                                >
                                                                    <Pause className="w-4 h-4 me-2" />
                                                                    Pause Campaign
                                                                </DropdownMenuItem>
                                                            ) : (
                                                                <DropdownMenuItem
                                                                    onClick={() => toggleStatus(campaign, "active")}
                                                                    className="cursor-pointer"
                                                                >
                                                                    <Play className="w-4 h-4 me-2" />
                                                                    Resume Campaign
                                                                </DropdownMenuItem>
                                                            )}
                                                            <DropdownMenuSeparator className="bg-border" />
                                                            <DropdownMenuItem
                                                                onClick={() => openDeleteDialog(campaign)}
                                                                className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                                                            >
                                                                <Trash2 className="w-4 h-4 me-2" />
                                                                Delete
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </>
            )}

            {/* Edit Name Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <DialogContent className="bg-card border-border text-foreground">
                    <DialogHeader>
                        <DialogTitle>{t('campaigns_edit_dialog_title')}</DialogTitle>
                        <DialogDescription className="text-muted-foreground">
                            {t('campaigns_edit_dialog_desc')}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-foreground">{t('campaigns_edit_dialog_label')}</Label>
                            <Input
                                id="name"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="bg-background border-input text-foreground"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setEditDialogOpen(false)} className="text-muted-foreground hover:text-foreground">
                            {t('campaigns_edit_dialog_cancel')}
                        </Button>
                        <Button onClick={handleSaveEdit} className="bg-purple-600 hover:bg-purple-700 text-white">
                            {t('campaigns_edit_dialog_save')}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent className="bg-card border-border text-foreground">
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t('campaigns_delete_dialog_title')}</AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground">
                            {t('campaigns_delete_dialog_desc')}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-muted border-border text-foreground hover:bg-muted/80">
                            {t('campaigns_delete_dialog_cancel')}
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmDelete}
                            className="bg-destructive hover:bg-destructive/90 text-white"
                        >
                            {t('campaigns_delete_dialog_btn')}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Pause to Edit Confirmation Dialog */}
            <AlertDialog open={pauseDialogOpen} onOpenChange={setPauseDialogOpen}>
                <AlertDialogContent className="bg-card border-border text-foreground">
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t('campaigns_pause_dialog_title')}</AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground">
                            {t('campaigns_pause_dialog_desc')}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-muted border-border text-foreground hover:bg-muted/80">
                            {t('campaigns_pause_dialog_cancel')}
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={async () => {
                                if (!campaignToPause) return;
                                try {
                                    await toggleStatus(campaignToPause, "paused");
                                    router.push(`/dashboard/edit/${campaignToPause.id}`);
                                } catch (error) {
                                    toast.error(t('campaigns_toast_autopause_failed'));
                                }
                            }}
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                            {t('campaigns_pause_dialog_btn')}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Campaign Assets Dialog */}
            <Dialog open={assetsDialogOpen} onOpenChange={setAssetsDialogOpen}>
                <DialogContent className="bg-card border-border text-foreground max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <QrCode className="w-5 h-5 text-purple-500" />
                            {t('campaigns_assets_title')}
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground">
                            {assetsCampaign?.name}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6 py-4">
                        {/* QR Code Section */}
                        <div className="space-y-4">
                            <h4 className="text-sm font-medium text-foreground">{t('campaigns_assets_qr_title')}</h4>
                            <div className="flex flex-col items-center gap-4">
                                <div className="bg-white p-4 rounded-xl shadow-sm border border-border">
                                    {assetsCampaign && (
                                        <QRCode
                                            id="campaign-qr-code"
                                            value={`${BASE_URL}/play/${assetsCampaign.id}`}
                                            size={180}
                                            level="H"
                                        />
                                    )}
                                </div>
                                <Button
                                    onClick={handleDownloadQR}
                                    variant="outline"
                                    className="border-input text-foreground hover:bg-muted"
                                >
                                    <Download className="w-4 h-4 me-2" />
                                    {t('campaigns_assets_qr_download')}
                                </Button>
                            </div>
                        </div>

                        {/* Link Section */}
                        <div className="space-y-3">
                            <h4 className="text-sm font-medium text-foreground">{t('campaigns_assets_link_title')}</h4>
                            <div className="flex items-center gap-2">
                                <Input
                                    readOnly
                                    value={assetsCampaign ? `${BASE_URL}/play/${assetsCampaign.id}` : ""}
                                    className="bg-background border-input text-foreground text-sm"
                                />
                                <Button
                                    onClick={handleCopyLink}
                                    variant="outline"
                                    size="icon"
                                    className="border-input hover:bg-muted shrink-0"
                                >
                                    {linkCopied ? (
                                        <Check className="w-4 h-4 text-green-500" />
                                    ) : (
                                        <Copy className="w-4 h-4" />
                                    )}
                                </Button>
                            </div>
                        </div>

                        {/* Flyer Design Section */}
                        <div className="space-y-3 pt-4 border-t border-border">
                            <div className="flex items-center justify-between">
                                <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
                                    <FileImage className="w-4 h-4 text-pink-500" />
                                    Professional Flyer Design
                                </h4>
                                {userCredits !== null && (
                                    <Badge
                                        className={`${(userCredits > 0 || userCredits === Infinity)
                                            ? "bg-purple-500/10 text-purple-600 border-purple-500/20"
                                            : "bg-muted text-muted-foreground border-border"
                                            }`}
                                    >
                                        {userCredits === Infinity
                                            ? "Unlimited credits"
                                            : `${userCredits} credit${userCredits !== 1 ? "s" : ""} remaining`
                                        }
                                    </Badge>
                                )}
                            </div>

                            <p className="text-sm text-muted-foreground">
                                Need a professional flyer for your campaign? We'll design a beautiful PDF for you.
                            </p>

                            {flyerRequestSent ? (
                                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 text-center">
                                    <Sparkles className="w-6 h-6 text-green-500 mx-auto mb-2" />
                                    <p className="text-green-600 font-medium">Request Sent!</p>
                                    <p className="text-sm text-muted-foreground mt-1">We'll email you the PDF within 24-48 hours.</p>
                                </div>
                            ) : userCredits === null ? (
                                <div className="flex items-center justify-center py-4">
                                    <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                                </div>
                            ) : userCredits > 0 ? (
                                <Button
                                    onClick={handleRequestFlyer}
                                    disabled={isRequestingFlyer}
                                    className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                                >
                                    {isRequestingFlyer ? (
                                        <>
                                            <Loader2 className="w-4 h-4 me-2 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <FileImage className="w-4 h-4 me-2" />
                                            Request Design (1 Credit)
                                        </>
                                    )}
                                </Button>
                            ) : (
                                <div className="bg-muted/50 border border-border rounded-lg p-4 text-center">
                                    <p className="text-muted-foreground text-sm">No credits left. Contact admin to get more.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Design Request Form Dialog */}
            <Dialog open={designFormOpen} onOpenChange={setDesignFormOpen}>
                <DialogContent className="bg-card border-border text-foreground max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-yellow-500" />
                            {t('campaigns_form_title')}
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground">
                            {designCampaign?.name} — {t(designCredits === 1 ? 'campaigns_credit_remaining' : 'campaigns_credits_remaining').replace('{credits}', designCredits.toString())}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-5 py-2">
                        {/* Logo Selection */}
                        <div className="space-y-3">
                            <Label className="text-foreground">{t('campaigns_form_logo')}</Label>

                            {/* Existing Logo Preview (if available and not using custom) */}
                            {/* Existing Logo Preview (if available and not using custom) */}
                            {!useCustomLogo && (
                                (designCampaign?.branding_override && typeof designCampaign.branding_override === 'object' && designCampaign.branding_override.logo_url) ||
                                (designCampaign?.brand_preset && designCampaign.brand_preset.logo_url)
                            ) && (
                                    <div className="flex items-center gap-4 p-3 border border-border rounded-lg bg-muted/30">
                                        <div className="w-12 h-12 relative rounded border border-border bg-background overflow-hidden">
                                            <img
                                                src={
                                                    (designCampaign?.branding_override as any)?.logo_url ||
                                                    designCampaign?.brand_preset?.logo_url
                                                }
                                                alt="Campaign Logo"
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-foreground">Using Campaign Logo</p>
                                            <p className="text-xs text-muted-foreground">This logo will be used for your design.</p>
                                        </div>
                                    </div>
                                )}

                            {/* Checkbox to toggle custom upload */}
                            {(
                                (designCampaign?.branding_override && typeof designCampaign.branding_override === 'object' && designCampaign.branding_override.logo_url) ||
                                (designCampaign?.brand_preset && designCampaign.brand_preset.logo_url)
                            ) && (
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="use-custom-logo"
                                            checked={useCustomLogo}
                                            onCheckedChange={(checked) => setUseCustomLogo(checked as boolean)}
                                        />
                                        <label
                                            htmlFor="use-custom-logo"
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-foreground"
                                        >
                                            Use a different logo
                                        </label>
                                    </div>
                                )}

                            {/* Upload Field (shown if custom logo is checked OR if no existing logo) */}
                            {useCustomLogo && (
                                <div className="flex items-center gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                    {designLogoPreview ? (
                                        <div className="relative w-16 h-16 rounded-lg border border-border overflow-hidden bg-muted">
                                            <img src={designLogoPreview} alt="Logo preview" className="w-full h-full object-contain" />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-16 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted/50">
                                            <Upload className="w-5 h-5 text-muted-foreground" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleLogoChange}
                                            className="bg-background border-input text-foreground text-sm cursor-pointer"
                                        />
                                        <p className="text-xs text-muted-foreground mt-1">{t('campaigns_form_logo_limits')}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Business Domain */}
                        <div className="space-y-2">
                            <Label className="text-foreground">{t('campaigns_form_domain')}</Label>
                            <Select value={designDomain} onValueChange={setDesignDomain}>
                                <SelectTrigger className="bg-background border-input text-foreground">
                                    <SelectValue placeholder={t('campaigns_form_domain_placeholder')} />
                                </SelectTrigger>
                                <SelectContent className="bg-card border-border">
                                    {DOMAIN_OPTIONS.map(opt => (
                                        <SelectItem key={opt.value} value={opt.value} className="text-foreground">
                                            {opt.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {designDomain === "Other" && (
                                <Input
                                    placeholder="Specify your business type..."
                                    value={designDomainOther}
                                    onChange={(e) => setDesignDomainOther(e.target.value)}
                                    className="bg-background border-input text-foreground mt-2"
                                />
                            )}
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label className="text-foreground">{t('campaigns_form_notes')}</Label>
                            <textarea
                                className="w-full min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                                placeholder={t('campaigns_form_notes_placeholder')}
                                value={designDescription}
                                onChange={(e) => setDesignDescription(e.target.value)}
                            />
                        </div>
                    </div>

                    <DialogFooter className="flex flex-col sm:flex-row gap-2">
                        <Button variant="ghost" onClick={() => setDesignFormOpen(false)} className="text-muted-foreground hover:text-foreground">
                            {t('campaigns_edit_dialog_cancel')}
                        </Button>
                        {designCredits > 0 ? (
                            <Button
                                onClick={handleSubmitDesignRequest}
                                disabled={isSubmittingDesign}
                                className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                            >
                                {isSubmittingDesign ? (
                                    <>
                                        <Loader2 className="w-4 h-4 me-2 animate-spin" />
                                        {t('campaigns_assets_flyer_submitting')}
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-4 h-4 me-2" />
                                        {t('campaigns_form_submit')}
                                    </>
                                )}
                            </Button>
                        ) : (
                            <div className="bg-muted/50 border border-border rounded-lg px-4 py-2 text-center">
                                <p className="text-muted-foreground text-sm">{t('campaigns_form_no_credits')}</p>
                            </div>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
