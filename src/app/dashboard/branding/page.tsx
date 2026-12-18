"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@supabase/supabase-js";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Loader2, Palette, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/context/LanguageContext";
import { BrandPresetsService } from "@/services/brand-presets.service";

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface BrandPreset {
    id: number;
    name: string;
    logo_url: string | null;
    primary_color: string;
    secondary_color: string | null;
    accent_color: string | null;
    created_at: string;
}

export default function BrandingPage() {
    const { t } = useLanguage();
    const [presets, setPresets] = useState<BrandPreset[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    // Delete state
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [deletingPreset, setDeletingPreset] = useState<BrandPreset | null>(null);
    const [linkedCampaigns, setLinkedCampaigns] = useState<{ id: number; name: string }[]>([]);
    const [isCheckingUsage, setIsCheckingUsage] = useState(false);

    // Form state
    const [presetName, setPresetName] = useState("");
    const [logoUrl, setLogoUrl] = useState("");
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [primaryColor, setPrimaryColor] = useState("#8B5CF6");
    const [secondaryColor, setSecondaryColor] = useState("");
    const [accentColor, setAccentColor] = useState("");

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Fetch presets
    async function fetchPresets() {
        setIsLoading(true);
        try {
            const data = await BrandPresetsService.getAll();
            setPresets(data);
        } catch (error) {
            toast.error(t('branding_toast_load_failed'));
        }
        setIsLoading(false);
    }

    useEffect(() => {
        fetchPresets();
    }, []);

    // Reset form
    function resetForm() {
        setPresetName("");
        setLogoUrl("");
        setLogoFile(null);
        setPrimaryColor("#8B5CF6");
        setSecondaryColor("");
        setAccentColor("");
    }

    // Handle file select
    function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                toast.error(t('branding_toast_size_limit'));
                return;
            }
            setLogoFile(file);
            setLogoUrl(URL.createObjectURL(file));
        }
    }

    // Upload logo to Supabase Storage
    async function uploadLogo(): Promise<string | null> {
        if (!logoFile) return null;

        setIsUploading(true);
        const fileExt = logoFile.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { data, error } = await supabase.storage
            .from("logos")
            .upload(fileName, logoFile);

        setIsUploading(false);

        if (error) {
            toast.error(t('branding_toast_upload_failed') + ": " + error.message);
            return null;
        }

        // Get public URL
        const { data: urlData } = supabase.storage
            .from("logos")
            .getPublicUrl(fileName);

        return urlData.publicUrl;
    }

    // Save preset
    async function handleSavePreset() {
        if (!presetName.trim()) {
            toast.error(t('branding_toast_enter_name'));
            return;
        }

        if (!primaryColor) {
            toast.error(t('branding_toast_primary_required'));
            return;
        }

        setIsSaving(true);

        // Upload logo if file selected
        // Upload logo if file selected
        let finalLogoUrl = logoUrl;
        if (logoFile) {
            const uploadedUrl = await uploadLogo();
            if (!uploadedUrl) {
                // Upload failed, stop here to prevent saving bad data
                setIsSaving(false);
                return;
            }
            finalLogoUrl = uploadedUrl;
        }

        const presetData = {
            name: presetName.trim(),
            logo_url: finalLogoUrl || null,
            primary_color: primaryColor,
            secondary_color: secondaryColor || null,
            accent_color: accentColor || null,
        };

        try {
            await BrandPresetsService.create(presetData);
            toast.success(t('branding_toast_created'));
            setIsDialogOpen(false);
            resetForm();
            fetchPresets();
        } catch (error: any) {
            toast.error(t('branding_toast_create_failed') + ": " + error.message);
        } finally {
            setIsSaving(false);
        }
    }

    // Open delete dialog — first check for linked campaigns
    async function openDeleteDialog(preset: BrandPreset) {
        setDeletingPreset(preset);
        setIsCheckingUsage(true);
        setDeleteDialogOpen(true);

        try {
            const campaigns = await BrandPresetsService.getCampaignsUsingPreset(preset.id);
            setLinkedCampaigns(campaigns);
        } catch {
            setLinkedCampaigns([]);
        } finally {
            setIsCheckingUsage(false);
        }
    }

    // Confirm delete (with force detach if campaigns are linked)
    async function handleConfirmDelete() {
        if (!deletingPreset) return;

        try {
            await BrandPresetsService.delete(deletingPreset.id, true);
            toast.success(t('branding_toast_deleted'));
            setDeleteDialogOpen(false);
            setLinkedCampaigns([]);
            fetchPresets();
        } catch (error: any) {
            toast.error(error.message || t('branding_toast_delete_failed'));
        }
    }

    // Count active colors
    function countColors(p: BrandPreset): number {
        let count = 1; // Primary is always there
        if (p.secondary_color) count++;
        if (p.accent_color) count++;
        return count;
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                        <Palette className="w-8 h-8 text-purple-500" />
                        {t('branding_title_page')}
                    </h1>
                    <p className="text-muted-foreground mt-2">{t('branding_subtitle_page')}</p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={(open) => {
                    setIsDialogOpen(open);
                    if (!open) resetForm();
                }}>
                    <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                            <Plus className="w-4 h-4 me-2" />
                            {t('branding_create_button')}
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border text-foreground max-w-lg">
                        <DialogHeader>
                            <DialogTitle>{t('branding_dialog_title')}</DialogTitle>
                            <DialogDescription className="text-muted-foreground">
                                {t('branding_dialog_desc')}
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6 py-4">
                            {/* Preset Name */}
                            <div className="space-y-2">
                                <Label className="text-foreground">{t('branding_form_name_label')} *</Label>
                                <Input
                                    placeholder={t('branding_form_name_placeholder')}
                                    value={presetName}
                                    onChange={(e) => setPresetName(e.target.value)}
                                    className="bg-background border-input text-foreground"
                                />
                            </div>

                            {/* Logo Upload */}
                            <div className="space-y-2">
                                <Label className="text-foreground">{t('branding_form_logo_label')}</Label>
                                <div className="flex items-center gap-4">
                                    {logoUrl ? (
                                        <div className="relative w-16 h-16 rounded-lg bg-background overflow-hidden border border-input">
                                            <img src={logoUrl} alt="Logo preview" className="w-full h-full object-contain" />
                                            <button
                                                onClick={() => {
                                                    setLogoUrl("");
                                                    setLogoFile(null);
                                                }}
                                                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive flex items-center justify-center"
                                            >
                                                <X className="w-3 h-3 text-white" />
                                            </button>
                                        </div>
                                    ) : (
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-16 h-16 rounded-lg bg-background border-2 border-dashed border-input flex items-center justify-center cursor-pointer hover:border-purple-500 transition-colors"
                                        >
                                            <Upload className="w-6 h-6 text-muted-foreground" />
                                        </div>
                                    )}
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />
                                    <div className="text-sm text-muted-foreground">
                                        <p>{t('branding_click_upload')}</p>
                                        <p className="text-xs">{t('branding_upload_limits')}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Colors */}
                            <div className="space-y-4">
                                <Label className="text-foreground">{t('branding_form_colors_label')}</Label>

                                {/* Primary Color - Required */}
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={primaryColor}
                                        onChange={(e) => setPrimaryColor(e.target.value)}
                                        className="w-10 h-10 rounded-lg border border-input cursor-pointer bg-transparent"
                                    />
                                    <div className="flex-1">
                                        <Input
                                            value={primaryColor}
                                            onChange={(e) => setPrimaryColor(e.target.value)}
                                            className="bg-background border-input text-foreground font-mono uppercase"
                                            placeholder="#8B5CF6"
                                        />
                                    </div>
                                    <span className="text-xs text-muted-foreground w-20">{t('branding_form_primary_label')} *</span>
                                </div>

                                {/* Secondary Color - Optional */}
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={secondaryColor || "#3B82F6"}
                                        onChange={(e) => setSecondaryColor(e.target.value)}
                                        className="w-10 h-10 rounded-lg border border-input cursor-pointer bg-transparent"
                                    />
                                    <div className="flex-1">
                                        <Input
                                            value={secondaryColor}
                                            onChange={(e) => setSecondaryColor(e.target.value)}
                                            className="bg-background border-input text-foreground font-mono uppercase"
                                            placeholder={t('branding_optional')}
                                        />
                                    </div>
                                    <span className="text-xs text-muted-foreground w-20">{t('branding_form_secondary_label')}</span>
                                </div>

                                {/* Accent Color - Optional */}
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={accentColor || "#EC4899"}
                                        onChange={(e) => setAccentColor(e.target.value)}
                                        className="w-10 h-10 rounded-lg border border-input cursor-pointer bg-transparent"
                                    />
                                    <div className="flex-1">
                                        <Input
                                            value={accentColor}
                                            onChange={(e) => setAccentColor(e.target.value)}
                                            className="bg-background border-input text-foreground font-mono uppercase"
                                            placeholder={t('branding_optional')}
                                        />
                                    </div>
                                    <span className="text-xs text-muted-foreground w-20">{t('branding_form_accent_label')}</span>
                                </div>
                            </div>

                            {/* Preview */}
                            <div className="pt-4 border-t border-border">
                                <p className="text-sm text-muted-foreground mb-3">{t('branding_preview_title')}</p>
                                <div className="flex gap-2">
                                    <div
                                        className="w-12 h-12 rounded-lg"
                                        style={{ backgroundColor: primaryColor }}
                                    />
                                    {secondaryColor && (
                                        <div
                                            className="w-12 h-12 rounded-lg"
                                            style={{ backgroundColor: secondaryColor }}
                                        />
                                    )}
                                    {accentColor && (
                                        <div
                                            className="w-12 h-12 rounded-lg"
                                            style={{ backgroundColor: accentColor }}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                variant="ghost"
                                onClick={() => setIsDialogOpen(false)}
                                className="text-muted-foreground"
                            >
                                {t('branding_cancel')}
                            </Button>
                            <Button
                                onClick={handleSavePreset}
                                disabled={isSaving || isUploading}
                                className="bg-purple-600 hover:bg-purple-700 text-white"
                            >
                                {(isSaving || isUploading) && (
                                    <Loader2 className="w-4 h-4 me-2 animate-spin" />
                                )}
                                {isUploading ? t('branding_uploading') : isSaving ? t('branding_saving') : t('branding_create_button')}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Presets Grid */}
            {isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
                </div>
            ) : presets.length === 0 ? (
                <Card className="bg-card border-border">
                    <CardContent className="flex flex-col items-center justify-center py-20 text-center">
                        <Palette className="w-12 h-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">{t('branding_empty_title')}</h3>
                        <p className="text-muted-foreground mb-6">{t('branding_empty_desc')}</p>
                        <Button
                            onClick={() => setIsDialogOpen(true)}
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                            <Plus className="w-4 h-4 me-2" />
                            {t('branding_create_button')}
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {presets.map((preset) => (
                        <Card key={preset.id} className="bg-card border-border hover:border-primary/50 transition-colors group">
                            <CardHeader className="flex flex-row items-start justify-between pb-2">
                                <div className="flex items-center gap-3">
                                    {preset.logo_url ? (
                                        <div className="w-12 h-12 rounded-lg bg-background overflow-hidden border border-input">
                                            <img src={preset.logo_url} alt={preset.name} className="w-full h-full object-contain" />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 rounded-lg bg-background border border-input flex items-center justify-center">
                                            <Palette className="w-6 h-6 text-muted-foreground" />
                                        </div>
                                    )}
                                    <div>
                                        <CardTitle className="text-foreground text-lg">{preset.name}</CardTitle>
                                        <p className="text-xs text-muted-foreground">{countColors(preset)} {t(countColors(preset) > 1 ? 'branding_colors_suffix' : 'branding_color_suffix')}</p>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => openDeleteDialog(preset)}
                                    className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="flex gap-2">
                                    <div
                                        className="w-10 h-10 rounded-lg border border-border"
                                        style={{ backgroundColor: preset.primary_color }}
                                        title={t('branding_color_primary_title')}
                                    />
                                    {preset.secondary_color && (
                                        <div
                                            className="w-10 h-10 rounded-lg border border-border"
                                            style={{ backgroundColor: preset.secondary_color }}
                                            title={t('branding_color_secondary_title')}
                                        />
                                    )}
                                    {preset.accent_color && (
                                        <div
                                            className="w-10 h-10 rounded-lg border border-border"
                                            style={{ backgroundColor: preset.accent_color }}
                                            title={t('branding_color_accent_title')}
                                        />
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={(open) => {
                setDeleteDialogOpen(open);
                if (!open) setLinkedCampaigns([]);
            }}>
                <AlertDialogContent className="bg-popover border-border text-popover-foreground">
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t('branding_delete_dialog_title')}</AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground" asChild>
                            <div>
                                <p>{t('branding_delete_dialog_desc').replace('{name}', deletingPreset?.name || '')}</p>
                                {isCheckingUsage && (
                                    <p className="mt-2 text-sm flex items-center gap-2">
                                        <Loader2 className="w-3 h-3 animate-spin" /> {t('branding_checking_usage')}
                                    </p>
                                )}
                                {linkedCampaigns.length > 0 && (
                                    <div className="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-md">
                                        <p className="text-yellow-600 dark:text-yellow-400 text-sm font-medium mb-1">
                                            {t('branding_delete_warning').replace('{count}', linkedCampaigns.length.toString()).replace('{plural}', linkedCampaigns.length > 1 ? 's' : '')}
                                        </p>
                                        <ul className="text-sm text-muted-foreground list-disc list-inside">
                                            {linkedCampaigns.map(c => (
                                                <li key={c.id}>{c.name}</li>
                                            ))}
                                        </ul>
                                        <p className="text-xs text-muted-foreground mt-2">
                                            {t('branding_delete_warning_desc')}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-muted border-input text-foreground hover:bg-muted/80">
                            {t('branding_cancel')}
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmDelete}
                            disabled={isCheckingUsage}
                            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                        >
                            {linkedCampaigns.length > 0 ? t('branding_delete_detach') : t('branding_delete_confirm')}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
