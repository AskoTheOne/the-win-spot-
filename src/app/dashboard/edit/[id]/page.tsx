"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Sparkles, Palette, Upload, X, Instagram, Star, Lock, Image } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useBrandPresets } from "@/hooks/useBrandPresets";
import { CampaignService } from "@/services/campaigns.service";
import { StorageService } from "@/services/storage.service";
import { ProfilesService } from "@/services/profiles.service";
import { planCanRemoveBranding, planHasCustomBranding, planHasSocialGate, planHasScratchCard } from "@/lib/plan-config";
import { convertWeightsToChances } from "@/utils/prize.utils";
import PrizeManager from "@/components/campaign/PrizeManager";
import { FILE_LIMITS, DEFAULT_COLORS } from "@/constants";
import type { Prize, BrandPreset, SocialRequirements, Branding } from "@/types";
import { ImageCropper } from "@/components/ui/image-cropper";
import { useLanguage } from "@/context/LanguageContext";

export default function EditCampaignPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { brandPresets } = useBrandPresets();
    const { t, dir } = useLanguage();

    const [isFetching, setIsFetching] = useState(true);
    const [isAllowed, setIsAllowed] = useState(false);

    // Campaign State
    const [campaignName, setCampaignName] = useState("");
    const [selectedGame, setSelectedGame] = useState<"wheel" | "scratch">("wheel");
    const [isSaving, setIsSaving] = useState(false);

    // Prize State with percentage-based system
    const [prizes, setPrizes] = useState<Prize[]>([
        { id: 1, name: "10% Off", percentage: 50 },
        { id: 2, name: "Free Coffee", percentage: 30 },
        { id: 3, name: "Try Again", percentage: 20, isBuffer: true },
    ]);

    // Branding State
    const [brandingMode, setBrandingMode] = useState<"preset" | "custom">("preset");
    const [selectedPresetId, setSelectedPresetId] = useState<string>("");
    const [customBranding, setCustomBranding] = useState<Branding>({
        logo_url: null,
        primary_color: DEFAULT_COLORS.PRIMARY,
        secondary_color: DEFAULT_COLORS.SECONDARY,
        accent_color: null,
    });
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [isUploadingLogo, setIsUploadingLogo] = useState(false);

    // Background State
    const [backgroundUrl, setBackgroundUrl] = useState<string>("");
    const [backgroundFile, setBackgroundFile] = useState<File | null>(null);
    const [isUploadingBackground, setIsUploadingBackground] = useState(false);
    const backgroundInputRef = useRef<HTMLInputElement>(null);
    const [selectedCategory, setSelectedCategory] = useState<string>("Food");

    // Image Cropper State
    const [showCropper, setShowCropper] = useState(false);
    const [tempImageForCrop, setTempImageForCrop] = useState<string>("");

    // Social Requirements State
    const [requireInstagram, setRequireInstagram] = useState(false);
    const [instagramUrl, setInstagramUrl] = useState("");
    const [requireGoogle, setRequireGoogle] = useState(false);
    const [googleMapsUrl, setGoogleMapsUrl] = useState("");
    const [requireTiktok, setRequireTiktok] = useState(false);
    const [tiktokUrl, setTiktokUrl] = useState("");

    // Wheel Configuration State
    const [segmentCount, setSegmentCount] = useState<number>(8);

    // Branding removal — fetch user's plan to determine eligibility
    const [canHideBranding, setCanHideBranding] = useState(false);
    const [canCustomBrand, setCanCustomBrand] = useState(false);
    const [canSocialGate, setCanSocialGate] = useState(false);
    const [canUseScratchCard, setCanUseScratchCard] = useState(false);

    // Fetch existing campaign on mount
    useEffect(() => {
        async function fetchCampaign() {
            try {
                const campaign = await CampaignService.getById(params.id);
                if (!campaign) {
                    toast.error("Campaign not found");
                    router.push("/dashboard/campaigns");
                    return;
                }

                if (campaign.status === "active") {
                    toast.error("Active campaigns cannot be edited. Please pause it first.");
                    router.push("/dashboard/campaigns");
                    return;
                }

                setIsAllowed(true);
                setCampaignName(campaign.name);
                setSelectedGame(campaign.game_type === "scratch_card" ? "scratch" : "wheel"); // Fallback check

                // Parse prizes (legacy JSON string or native JSONB)
                let parsedPrizes = [];
                if (typeof campaign.prizes === 'string') {
                    try { parsedPrizes = JSON.parse(campaign.prizes); } catch (e) { }
                } else {
                    parsedPrizes = campaign.prizes || [];
                }

                if (parsedPrizes.length > 0) {
                    setPrizes(parsedPrizes);
                }

                // Branding
                if (campaign.brand_preset_id) {
                    setBrandingMode("preset");
                    setSelectedPresetId(campaign.brand_preset_id.toString());
                } else if (campaign.branding_override) {
                    setBrandingMode("custom");
                    setCustomBranding({
                        logo_url: campaign.branding_override.logo_url || null,
                        primary_color: campaign.branding_override.primary_color || DEFAULT_COLORS.PRIMARY,
                        secondary_color: campaign.branding_override.secondary_color || DEFAULT_COLORS.SECONDARY,
                        accent_color: campaign.branding_override.accent_color || null,
                    });
                }

                if (campaign.branding_override?.background_url) {
                    setBackgroundUrl(campaign.branding_override.background_url);
                }
                if (campaign.branding_override?.segment_count) {
                    setSegmentCount(campaign.branding_override.segment_count);
                }

                // Social Requirements
                if (campaign.social_requirements) {
                    if (campaign.social_requirements.instagram_url) {
                        setRequireInstagram(true);
                        setInstagramUrl(campaign.social_requirements.instagram_url);
                    }
                    if (campaign.social_requirements.google_maps_url) {
                        setRequireGoogle(true);
                        setGoogleMapsUrl(campaign.social_requirements.google_maps_url);
                    }
                    if (campaign.social_requirements.tiktok_url) {
                        setRequireTiktok(true);
                        setTiktokUrl(campaign.social_requirements.tiktok_url);
                    }
                }

            } catch (error) {
                console.error(error);
                toast.error("Failed to load campaign data");
                router.push("/dashboard/campaigns");
            } finally {
                setIsFetching(false);
            }
        }

        fetchCampaign();
    }, [params.id, router]);

    // Set default preset when brand presets load (only if no preset is already set and brandingMode is preset)
    useEffect(() => {
        if (!isFetching && brandingMode === "preset" && brandPresets.length > 0 && !selectedPresetId) {
            setSelectedPresetId(brandPresets[0].id.toString());
        }
    }, [brandPresets, selectedPresetId, isFetching, brandingMode]);

    // Fetch plan type on mount to check branding removal eligibility
    useEffect(() => {
        ProfilesService.getCurrentUserProfile()
            .then((profile) => {
                if (profile?.role === 'super_admin') {
                    setCanHideBranding(true);
                    setCanCustomBrand(true);
                    setCanSocialGate(true);
                    setCanUseScratchCard(true);
                } else {
                    setCanHideBranding(planCanRemoveBranding(profile?.plan_type));
                    setCanCustomBrand(planHasCustomBranding(profile?.plan_type));
                    setCanSocialGate(planHasSocialGate(profile?.plan_type));
                    setCanUseScratchCard(planHasScratchCard(profile?.plan_type));
                }
            })
            .catch(() => {
                setCanHideBranding(false);
                setCanCustomBrand(false);
                setCanSocialGate(false);
                setCanUseScratchCard(false);
            });
    }, []);


    // Logo upload handling
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > FILE_LIMITS.LOGO_MAX_SIZE) {
                toast.error("File size must be less than 2MB");
                return;
            }
            setLogoFile(file);
            setCustomBranding({ ...customBranding, logo_url: URL.createObjectURL(file) });
        }
    };

    const uploadLogo = async (): Promise<string | null> => {
        if (!logoFile) return customBranding.logo_url;

        setIsUploadingLogo(true);
        try {
            const logoUrl = await StorageService.uploadLogo(logoFile);
            setIsUploadingLogo(false);
            return logoUrl;
        } catch (error: any) {
            setIsUploadingLogo(false);
            toast.error("Failed to upload logo: " + error.message);
            return null;
        }
    };

    // Validate prizes
    const validatePrizesForSave = (): boolean => {
        for (const prize of prizes) {
            if (!prize.name.trim()) {
                toast.error("All prizes must have a name");
                return false;
            }
            if (!prize.isBuffer && !prize.isNoWin) {
                if (prize.percentage === undefined || prize.percentage < 0) {
                    toast.error("All prizes must have a valid percentage (0-100)");
                    return false;
                }
            }
        }

        // Ensure there's at least one buffer prize
        const hasBuffer = prizes.some((p) => p.isBuffer || p.isNoWin);
        if (!hasBuffer) {
            toast.error('Please add a "Try Again" buffer option');
            return false;
        }

        return true;
    };

    // Preset backgrounds
    // ADD YOUR OWN IMAGE URLS HERE - Simply add more objects to this array with your custom background URLs
    const PRESET_BACKGROUNDS = [
        {
            id: "barber-1",
            name: "Barber Shop 1",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Barber 1.jpg",
            category: "Barber",
        },
        {
            id: "barber-2",
            name: "Barber Shop 2",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Barber 2.jpg",
            category: "Barber",
        },
        {
            id: "barber-3",
            name: "Barber Shop 3",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Barber 3.jpg",
            category: "Barber",
        },
        {
            id: "burger",
            name: "Burger Joint",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Burger.jpg",
            category: "Food",
        },
        {
            id: "cakes",
            name: "Sweet Cakes",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Cakes.jpg",
            category: "Food",
        },
        {
            id: "coffee-1",
            name: "Coffee Shop 1",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Coffee 1.jpg",
            category: "Coffee",
        },
        {
            id: "coffee-2",
            name: "Coffee Shop 2",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Coffee 2.jpg",
            category: "Coffee",
        },
        {
            id: "gym-1",
            name: "Fitness Gym 1",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Gym 1.jpg",
            category: "Gym",
        },
        {
            id: "gym-2",
            name: "Fitness Gym 2",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Gym 2.jpg",
            category: "Gym",
        },
        {
            id: "gym-3",
            name: "Fitness Gym 3",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Gym 3.jpg",
            category: "Gym",
        },
        {
            id: "gym-4",
            name: "Fitness Gym 4",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Gym 4.jpg",
            category: "Gym",
        },
        {
            id: "pizza",
            name: "Pizza Place",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Pizza.jpg",
            category: "Food",
        },
        {
            id: "play-1",
            name: "Playful 1",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Play 1.jpg",
            category: "Play",
        },
        {
            id: "play-2",
            name: "Playful 2",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Play 2.jpeg",
            category: "Play",
        },
        {
            id: "restaurant",
            name: "Fine Dining",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Restaurant.jpg",
            category: "Food",
        },
        {
            id: "target",
            name: "Target Style",
            url: "https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/backgrounds/Target.jpeg",
            category: "Other",
        },
    ];

    // Background file handling
    const handleBackgroundFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > FILE_LIMITS.BACKGROUND_MAX_SIZE) {
                toast.error("Background image must be less than 5MB");
                return;
            }
            if (!file.type.startsWith("image/")) {
                toast.error("Please upload a valid image file");
                return;
            }
            // Show cropper instead of uploading immediately
            const reader = new FileReader();
            reader.onload = () => {
                setTempImageForCrop(reader.result as string);
                setShowCropper(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCropComplete = (croppedFile: File) => {
        // Set the cropped file and create preview URL
        setBackgroundFile(croppedFile);
        const previewUrl = URL.createObjectURL(croppedFile);
        setBackgroundUrl(previewUrl);
        setShowCropper(false);
        setTempImageForCrop("");
    };

    const handleCropCancel = () => {
        setShowCropper(false);
        setTempImageForCrop("");
        // Reset file input
        if (backgroundInputRef.current) {
            backgroundInputRef.current.value = "";
        }
    };

    const uploadBackground = async (): Promise<string | null> => {
        if (!backgroundFile) return backgroundUrl || null;

        setIsUploadingBackground(true);
        try {
            const bgUrl = await StorageService.uploadBackground(backgroundFile);
            setIsUploadingBackground(false);
            return bgUrl;
        } catch (error: any) {
            setIsUploadingBackground(false);
            toast.error("Failed to upload background: " + error.message);
            return null;
        }
    };

    // Get active branding for preview
    const getActiveBranding = (): Branding => {
        if (brandingMode === "preset" && selectedPresetId) {
            const preset = brandPresets.find((p) => p.id.toString() === selectedPresetId);
            if (preset) {
                return {
                    logo_url: preset.logo_url,
                    primary_color: preset.primary_color,
                    secondary_color: preset.secondary_color,
                    accent_color: preset.accent_color,
                };
            }
        }
        return customBranding;
    };

    const activeBranding = getActiveBranding();

    // Launch campaign
    const handleLaunch = async () => {
        if (!campaignName.trim()) {
            toast.error("Please enter a campaign name");
            return;
        }

        if (prizes.length < 2) {
            toast.error("Please add at least 2 prizes");
            return;
        }

        if (!validatePrizesForSave()) return;

        setIsSaving(true);

        try {
            // Upload custom logo if needed
            let finalBrandingOverride: Branding | null = null;
            let brandPresetId: number | null = null;

            // Upload background if provided
            let finalBackgroundUrl: string | null = null;
            if (backgroundUrl) {
                finalBackgroundUrl = await uploadBackground();
            }

            if (brandingMode === "custom") {
                const uploadedLogoUrl = await uploadLogo();
                finalBrandingOverride = {
                    ...customBranding,
                    logo_url: uploadedLogoUrl,
                    background_url: finalBackgroundUrl,
                    segment_count: segmentCount,
                } as Branding & { segment_count: number };
            } else if (selectedPresetId) {
                brandPresetId = parseInt(selectedPresetId);
                // If using preset but have background or segment_count, add override
                if (finalBackgroundUrl || segmentCount !== 8) {
                    finalBrandingOverride = {
                        background_url: finalBackgroundUrl,
                        segment_count: segmentCount,
                    } as Branding & { segment_count: number };
                }
            } else {
                // No preset selected (e.g. brand_presets table is empty)
                // Still save background and segment_count if provided
                if (finalBackgroundUrl || segmentCount !== 8) {
                    finalBrandingOverride = {
                        background_url: finalBackgroundUrl,
                        segment_count: segmentCount,
                    } as Branding & { segment_count: number };
                }
            }

            // Convert weights to chances (percentages) for backward compatibility
            const prizesWithChances = convertWeightsToChances(prizes);

            const campaignData: any = {
                name: campaignName.trim(),
                game_type: selectedGame === "wheel" ? "spin_wheel" : "scratch",
                prizes: prizesWithChances,
            };

            // Add branding data
            if (brandPresetId) {
                campaignData.brand_preset_id = brandPresetId;
            }
            if (finalBrandingOverride) {
                campaignData.branding_override = finalBrandingOverride;
            }

            // Add social requirements
            const socialReqs: SocialRequirements = {};
            if (requireInstagram && instagramUrl.trim()) {
                socialReqs.instagram_url = instagramUrl.trim();
            }
            if (requireGoogle && googleMapsUrl.trim()) {
                socialReqs.google_maps_url = googleMapsUrl.trim();
            }
            if (requireTiktok && tiktokUrl.trim()) {
                socialReqs.tiktok_url = tiktokUrl.trim();
            }
            if (Object.keys(socialReqs).length > 0) {
                campaignData.social_requirements = socialReqs;
            } else {
                campaignData.social_requirements = null; // Clear existing if any
            }

            await CampaignService.update(params.id, campaignData);

            toast.success("Campaign Updated!");
            router.push("/dashboard/campaigns");
        } catch (error: any) {
            toast.error("Error updating campaign: " + error.message);
        } finally {
            setIsSaving(false);
        }
    };

    if (isFetching) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                <Loader2 className="w-12 h-12 animate-spin text-purple-500" />
                <p className="text-muted-foreground text-lg">Loading Campaign Editor...</p>
            </div>
        );
    }

    if (!isAllowed) return null;

    return (
        <div className="space-y-8 pb-20">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Edit Campaign</h1>

            {selectedGame === "scratch" && !canUseScratchCard && (
                <div className="p-4 rounded-xl border border-yellow-500/50 bg-yellow-500/10 text-yellow-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Lock className="w-5 h-5 flex-shrink-0" />
                        <p className="text-sm font-medium">Your current plan doesn't include Scratch Card. Upgrade to keep using this game type.</p>
                    </div>
                    <Button asChild variant="outline" className="border-yellow-500/30 hover:bg-yellow-500/20 text-yellow-600 flex-shrink-0">
                        <a href="/choose-plan">Upgrade Plan</a>
                    </Button>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Configuration Form */}
                <div className="lg:col-span-2 space-y-8 self-start">

                    {/* 1. Campaign Name */}
                    <Card className="bg-card border-border shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-foreground">{t('create_campaign_title')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Label htmlFor="campaignName" className="text-foreground">{t('create_campaign_name_label')}</Label>
                                <Input
                                    id="campaignName"
                                    placeholder={t('create_campaign_name_placeholder')}
                                    className="bg-background border-input text-foreground placeholder:text-muted-foreground"
                                    value={campaignName}
                                    onChange={(e) => setCampaignName(e.target.value)}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* 2. Game Selection */}
                    <Card className="bg-card border-border shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-foreground">{t('create_game_selection_title')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div
                                    onClick={() => setSelectedGame("wheel")}
                                    className={`cursor-pointer rounded-xl border-2 p-6 transition-all hover:bg-muted/50 ${selectedGame === "wheel"
                                        ? "border-primary bg-primary/5"
                                        : "border-border bg-card"
                                        }`}
                                >
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                                            <Loader2 className="w-6 h-6 animate-spin-slow" />
                                        </div>
                                        <span className="font-bold text-lg text-foreground">{t('game_spin_title')}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{t('game_spin_desc')}</p>
                                </div>

                                <div
                                    onClick={() => {
                                        if (canUseScratchCard) {
                                            setSelectedGame("scratch");
                                        } else {
                                            toast.error("Scratch Card is available on Growth & Business plans.");
                                        }
                                    }}
                                    className={`relative cursor-pointer rounded-xl border-2 p-6 transition-all ${!canUseScratchCard
                                            ? "opacity-50 cursor-not-allowed border-border bg-muted/30"
                                            : selectedGame === "scratch"
                                                ? "border-purple-500 bg-purple-500/5 hover:bg-muted/50"
                                                : "border-border bg-card hover:bg-muted/50"
                                        }`}
                                >
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className={`p-2 rounded-lg ${!canUseScratchCard ? "bg-muted text-muted-foreground" : "bg-purple-500/10 text-purple-500"}`}>
                                            <Sparkles className="w-6 h-6" />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-lg text-foreground">{t('game_scratch_title')}</span>
                                            {!canUseScratchCard && <Lock className="w-4 h-4 text-muted-foreground" />}
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{t('game_scratch_desc')}</p>
                                    {!canUseScratchCard && (
                                        <p className="text-xs text-purple-500 mt-2 font-medium">Available on Growth & Business plans</p>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 3. Branding Section */}
                    <Card className="bg-card border-border shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-foreground">
                                <Palette className="w-5 h-5 text-purple-500" />
                                {t('create_branding_title')}
                            </CardTitle>
                            <CardDescription className="text-muted-foreground">
                                {t('create_branding_desc')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Tabs value={brandingMode} onValueChange={(v) => setBrandingMode(v as "preset" | "custom")}>
                                <TabsList className="bg-muted mb-6 w-full justify-start">
                                    <TabsTrigger value="preset" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                                        {t('create_branding_preset')}
                                    </TabsTrigger>
                                    <TabsTrigger value="custom" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                                        {t('create_branding_custom')}
                                    </TabsTrigger>
                                </TabsList>

                                {/* Preset Selection */}
                                <TabsContent value="preset" className="space-y-4">
                                    {brandPresets.length === 0 ? (
                                        <div className="text-center py-8 text-muted-foreground">
                                            <Palette className="w-10 h-10 mx-auto mb-3 text-muted-foreground/50" />
                                            <p>No brand presets found.</p>
                                            <p className="text-sm">Create one in the Branding page first, or use Custom Branding.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <Label className="text-foreground">{t('select_brand_preset')}</Label>
                                            <Select value={selectedPresetId} onValueChange={setSelectedPresetId}>
                                                <SelectTrigger className="bg-background border-input text-foreground">
                                                    <SelectValue placeholder="Choose a preset" />
                                                </SelectTrigger>
                                                <SelectContent className="bg-popover border-border text-popover-foreground">
                                                    {brandPresets.map((preset) => (
                                                        <SelectItem key={preset.id} value={preset.id.toString()}>
                                                            <div className="flex items-center gap-3">
                                                                <div
                                                                    className="w-4 h-4 rounded"
                                                                    style={{ backgroundColor: preset.primary_color }}
                                                                />
                                                                {preset.name}
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    )}
                                </TabsContent>

                                {/* Custom Branding */}
                                <TabsContent value="custom" className="space-y-6">
                                    {/* Logo Upload */}
                                    <div className="space-y-2">
                                        <Label className="text-foreground">Logo</Label>
                                        <div className="flex items-center gap-4">
                                            {customBranding.logo_url ? (
                                                <div className="relative w-16 h-16 rounded-lg bg-muted overflow-hidden border border-border">
                                                    <img src={customBranding.logo_url} alt="Logo preview" className="w-full h-full object-contain" />
                                                    <button
                                                        onClick={() => {
                                                            setCustomBranding({ ...customBranding, logo_url: null });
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
                                                    className="w-16 h-16 rounded-lg bg-muted/50 border-2 border-dashed border-input flex items-center justify-center cursor-pointer hover:border-primary transition-colors"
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
                                            <div className="text-sm text-slate-500">
                                                <p>Upload your logo</p>
                                                <p className="text-xs">PNG, JPG up to 2MB</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Color Pickers */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-sm">Primary Color</Label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="color"
                                                    value={customBranding.primary_color}
                                                    onChange={(e) => setCustomBranding({ ...customBranding, primary_color: e.target.value })}
                                                    className="w-10 h-10 rounded border border-slate-700 cursor-pointer bg-transparent"
                                                />
                                                <Input
                                                    value={customBranding.primary_color}
                                                    onChange={(e) => setCustomBranding({ ...customBranding, primary_color: e.target.value })}
                                                    className="bg-slate-950 border-slate-700 text-white font-mono text-sm uppercase flex-1"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-sm">Secondary Color</Label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="color"
                                                    value={customBranding.secondary_color || "#3B82F6"}
                                                    onChange={(e) => setCustomBranding({ ...customBranding, secondary_color: e.target.value })}
                                                    className="w-10 h-10 rounded border border-slate-700 cursor-pointer bg-transparent"
                                                />
                                                <Input
                                                    value={customBranding.secondary_color || ""}
                                                    onChange={(e) => setCustomBranding({ ...customBranding, secondary_color: e.target.value })}
                                                    placeholder="Optional"
                                                    className="bg-slate-950 border-slate-700 text-white font-mono text-sm uppercase flex-1"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-sm">Accent Color</Label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="color"
                                                    value={customBranding.accent_color || "#EC4899"}
                                                    onChange={(e) => setCustomBranding({ ...customBranding, accent_color: e.target.value })}
                                                    className="w-10 h-10 rounded border border-slate-700 cursor-pointer bg-transparent"
                                                />
                                                <Input
                                                    value={customBranding.accent_color || ""}
                                                    onChange={(e) => setCustomBranding({ ...customBranding, accent_color: e.target.value })}
                                                    placeholder="Optional"
                                                    className="bg-slate-950 border-slate-700 text-white font-mono text-sm uppercase flex-1"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>

                    {/* 4. Background Manager */}
                    <Card className="bg-card border-border shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-foreground">
                                <Image className="w-5 h-5 text-blue-500" />
                                {t('create_background_title')}
                            </CardTitle>
                            <CardDescription className="text-muted-foreground">
                                {t('create_background_desc')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Tabs defaultValue="library">
                                <TabsList className="bg-muted mb-6 w-full justify-start">
                                    <TabsTrigger value="library" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                                        {t('library')}
                                    </TabsTrigger>
                                    <TabsTrigger value="upload" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                                        {t('upload_custom')}
                                    </TabsTrigger>
                                </TabsList>

                                {/* Preset Library */}
                                <TabsContent value="library" className="space-y-4">
                                    <div className="mb-4">
                                        <div className="w-[200px]">
                                            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                                <SelectTrigger className="bg-background border-input text-foreground">
                                                    <SelectValue placeholder="Choose category" />
                                                </SelectTrigger>
                                                <SelectContent className="bg-popover border-border text-popover-foreground">
                                                    {["Food", "Barber", "Coffee", "Gym", "Play", "Other"].map(category => (
                                                        <SelectItem key={category} value={category}>{category}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {PRESET_BACKGROUNDS.filter(p => p.category === selectedCategory).map((preset) => (
                                            <div
                                                key={preset.id}
                                                onClick={() => {
                                                    setBackgroundUrl(preset.url);
                                                    setBackgroundFile(null);
                                                }}
                                                className={`relative aspect-[9/16] rounded-lg overflow-hidden cursor-pointer transition-all hover:scale-105 ${backgroundUrl === preset.url
                                                    ? "ring-4 ring-primary"
                                                    : "ring-1 ring-border hover:ring-primary/50"
                                                    }`}
                                            >
                                                <img
                                                    src={preset.url}
                                                    alt={preset.name}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
                                                    <span className="text-white text-xs font-semibold">
                                                        {preset.name}
                                                    </span>
                                                </div>
                                                {backgroundUrl === preset.url && (
                                                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                                        <span className="text-primary-foreground text-xs">✓</span>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                        {/* None Option */}
                                        <div
                                            onClick={() => {
                                                setBackgroundUrl("");
                                                setBackgroundFile(null);
                                            }}
                                            className={`relative aspect-[9/16] rounded-lg overflow-hidden cursor-pointer transition-all hover:scale-105 border-2 border-dashed flex items-center justify-center ${backgroundUrl === ""
                                                ? "border-primary bg-primary/10"
                                                : "border-border bg-muted/20 hover:border-primary/50"
                                                }`}
                                        >
                                            <div className="text-center">
                                                <X className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
                                                <span className="text-[10px] text-muted-foreground">None</span>
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>

                                {/* Custom Upload */}
                                <TabsContent value="upload" className="space-y-4">
                                    <div className="space-y-4">
                                        {backgroundUrl && backgroundFile ? (
                                            <div className="relative w-48 mx-auto aspect-[9/16] rounded-lg overflow-hidden border border-border">
                                                <img src={backgroundUrl} alt="Background preview" className="w-full h-full object-cover" />
                                                <button
                                                    onClick={() => {
                                                        setBackgroundUrl("");
                                                        setBackgroundFile(null);
                                                    }}
                                                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-destructive flex items-center justify-center hover:bg-destructive/90 transition-colors"
                                                >
                                                    <X className="w-4 h-4 text-white" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div
                                                onClick={() => backgroundInputRef.current?.click()}
                                                className="w-48 mx-auto aspect-[9/16] rounded-lg bg-muted/50 border-2 border-dashed border-input flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors"
                                            >
                                                <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                                                <p className="text-muted-foreground font-medium text-sm">{t('upload_custom')}</p>
                                                <p className="text-muted-foreground/70 text-xs mt-1">PNG, JPG (5MB)</p>
                                            </div>
                                        )}
                                        <input
                                            ref={backgroundInputRef}
                                            type="file"
                                            accept="image/*"
                                            onChange={handleBackgroundFileSelect}
                                            className="hidden"
                                        />
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>

                    {/* 5. Prize Manager */}
                    <PrizeManager
                        prizes={prizes}
                        onChange={setPrizes}
                        onSegmentCountChange={setSegmentCount}
                        initialSegmentCount={segmentCount}
                        gamificationType={selectedGame === "wheel" ? "spin_wheel" : "scratch"}
                    />

                    {/* 6. Unlock Requirements (Social Gate) */}
                    <Card className="bg-card border-border shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-foreground">
                                <Lock className="w-5 h-5 text-yellow-500" />
                                {t('create_social_requirements_title')}
                            </CardTitle>
                            <CardDescription className="text-muted-foreground">
                                {t('create_social_requirements_desc')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Instagram Requirement */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id="requireInstagram"
                                        checked={requireInstagram}
                                        onCheckedChange={(checked) => setRequireInstagram(checked === true)}
                                        className="border-muted-foreground data-[state=checked]:bg-pink-600"
                                    />
                                    <Label htmlFor="requireInstagram" className="flex items-center gap-2 cursor-pointer text-foreground">
                                        <Instagram className="w-5 h-5 text-pink-500" />
                                        Require Instagram Follow
                                    </Label>
                                </div>
                                {requireInstagram && (
                                    <div className="ms-8">
                                        <Input
                                            placeholder="https://instagram.com/yourpage"
                                            value={instagramUrl}
                                            onChange={(e) => setInstagramUrl(e.target.value)}
                                            className="bg-background border-input text-foreground"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Google Review Requirement */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id="requireGoogle"
                                        checked={requireGoogle}
                                        onCheckedChange={(checked) => setRequireGoogle(checked === true)}
                                        className="border-muted-foreground data-[state=checked]:bg-yellow-600"
                                    />
                                    <Label htmlFor="requireGoogle" className="flex items-center gap-2 cursor-pointer text-foreground">
                                        <Star className="w-5 h-5 text-yellow-500" />
                                        Require Google Review
                                    </Label>
                                </div>
                                {requireGoogle && (
                                    <div className="ms-8">
                                        <Input
                                            placeholder="https://g.page/yourbusiness/review"
                                            value={googleMapsUrl}
                                            onChange={(e) => setGoogleMapsUrl(e.target.value)}
                                            className="bg-background border-input text-foreground"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* TikTok Follow Requirement */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id="requireTiktok"
                                        checked={requireTiktok}
                                        onCheckedChange={(checked) => setRequireTiktok(checked === true)}
                                        className="border-muted-foreground data-[state=checked]:bg-black data-[state=checked]:dark:bg-white"
                                    />
                                    <Label htmlFor="requireTiktok" className="flex items-center gap-2 cursor-pointer text-foreground">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-black dark:text-white">
                                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                                        </svg>
                                        Require TikTok Follow
                                    </Label>
                                </div>
                                {requireTiktok && (
                                    <div className="ms-8">
                                        <Input
                                            placeholder="https://tiktok.com/@yourpage"
                                            value={tiktokUrl}
                                            onChange={(e) => setTiktokUrl(e.target.value)}
                                            className="bg-background border-input text-foreground"
                                        />
                                    </div>
                                )}
                            </div>

                            {!requireInstagram && !requireGoogle && !requireTiktok && (
                                <p className="text-slate-500 text-sm text-center py-2">
                                    No unlock requirements set. Users can play immediately.
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Button
                        onClick={handleLaunch}
                        disabled={isSaving || isUploadingLogo || isUploadingBackground}
                        size="lg"
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-lg h-14"
                    >
                        {(isSaving || isUploadingLogo || isUploadingBackground) && <Loader2 className="w-5 h-5 me-2 animate-spin" />}
                        {isUploadingBackground
                            ? t('create_status_uploading_bg')
                            : isUploadingLogo
                                ? t('create_status_uploading_logo')
                                : isSaving
                                    ? "Saving Updates..."
                                    : "Save Changes"}
                    </Button>
                </div>

                {/* Right Column: Live Preview */}
                <div className="lg:col-span-1">
                    {/* Fixed Preview Container */}
                    <div className="hidden lg:block">
                        {/* This creates the space for the fixed positioned element */}
                        <div className="h-[680px]">
                            {/* Actually fixed preview */}
                            <div
                                className="fixed top-24 w-[300px] hidden lg:block"
                                style={{
                                    // Center preview in its column area
                                    // LTR: in rightmost column (from right)
                                    // RTL: in leftmost column (from left)
                                    ...(dir === 'rtl'
                                        ? { left: 'max(2rem, calc((100vw - 16rem) / 6 - 150px))' }
                                        : { right: 'calc((100vw - 16rem) / 6 - 150px)' }
                                    )
                                }}
                            >
                                <h2 className="text-xl font-bold mb-4 text-center text-muted-foreground">{t('create_live_preview')}</h2>
                                <div className="mx-auto w-[300px] h-[600px] border-4 border-black rounded-[3rem] bg-slate-950 shadow-2xl overflow-hidden relative ring-4 ring-slate-800">
                                    {/* Phone Status Bar Simulation */}
                                    <div className="absolute top-0 w-full h-8 bg-black/20 z-20 flex justify-between px-6 items-center">
                                        <div className="text-[10px] items-center flex gap-1 font-medium text-white">9:41</div>
                                        <div className="flex gap-1">
                                            <div className="w-4 h-2 bg-white rounded-[2px]" />
                                            <div className="w-3 h-2 bg-white rounded-[2px]" />
                                        </div>
                                    </div>

                                    {/* Game Screen Content */}
                                    <div
                                        className="h-full w-full p-6 flex flex-col items-center justify-center text-center relative overflow-hidden"
                                        style={{
                                            background: backgroundUrl
                                                ? 'transparent'
                                                : `linear-gradient(to bottom, ${activeBranding.primary_color}dd, ${activeBranding.secondary_color || activeBranding.primary_color}88, #0f172a)`,
                                        }}
                                    >
                                        {/* Background Image Layer */}
                                        {backgroundUrl && (
                                            <>
                                                <img
                                                    src={backgroundUrl}
                                                    alt="Background"
                                                    className="absolute inset-0 w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-black/50" />
                                            </>
                                        )}
                                        {/* Logo */}
                                        {activeBranding.logo_url && (
                                            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-16 h-16 rounded-xl bg-white/10 backdrop-blur-sm overflow-hidden">
                                                <img src={activeBranding.logo_url} alt="Logo" className="w-full h-full object-contain p-2" />
                                            </div>
                                        )}

                                        {/* Campaign Title */}
                                        <h3 className="text-white text-2xl font-bold mb-8 z-10 break-words w-full" style={{ marginTop: activeBranding.logo_url ? "40px" : "0" }}>
                                            {campaignName || t('preview_title')}
                                        </h3>

                                        {/* Dynamic Game Visual */}
                                        <div className="relative z-10 mb-12">
                                            {selectedGame === "wheel" ? (
                                                <div
                                                    className="w-48 h-48 rounded-full border-4 relative shadow-xl flex items-center justify-center"
                                                    style={{ borderColor: activeBranding.accent_color || activeBranding.secondary_color || "#facc15" }}
                                                >
                                                    {/* Wheel Segments Simulation - Dynamic Colors */}
                                                    <div
                                                        className="absolute inset-0 rounded-full opacity-80"
                                                        style={{
                                                            background: (() => {
                                                                const primary = activeBranding.primary_color;
                                                                const secondary = activeBranding.secondary_color;
                                                                const accent = activeBranding.accent_color;

                                                                // Generate alternating color pattern
                                                                if (accent) {
                                                                    // 3 colors: primary, secondary, accent repeating
                                                                    return `conic-gradient(from 0deg, ${primary} 0deg 60deg, ${secondary} 60deg 120deg, ${accent} 120deg 180deg, ${primary} 180deg 240deg, ${secondary} 240deg 300deg, ${accent} 300deg 360deg)`;
                                                                } else if (secondary) {
                                                                    // 2 colors: alternating primary and secondary
                                                                    return `conic-gradient(from 0deg, ${primary} 0deg 60deg, ${secondary} 60deg 120deg, ${primary} 120deg 180deg, ${secondary} 180deg 240deg, ${primary} 240deg 300deg, ${secondary} 300deg 360deg)`;
                                                                } else {
                                                                    // 1 color: alternate with white for visibility
                                                                    return `conic-gradient(from 0deg, ${primary} 0deg 60deg, #ffffff 60deg 120deg, ${primary} 120deg 180deg, #ffffff 180deg 240deg, ${primary} 240deg 300deg, #ffffff 300deg 360deg)`;
                                                                }
                                                            })()
                                                        }}
                                                    />
                                                    <div className="w-4 h-4 rounded-full bg-white z-20 shadow-lg" />
                                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-t-[20px] border-t-white border-r-[10px] border-r-transparent z-20" />
                                                </div>
                                            ) : (
                                                <div className="w-48 h-32 bg-slate-300 rounded-lg relative overflow-hidden flex items-center justify-center shadow-xl group cursor-pointer">
                                                    <div className="absolute inset-0 bg-slate-400 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-700">
                                                        <span className="text-slate-600 font-bold text-xl flex items-center gap-2"><Sparkles className="w-5 h-5" /> SCRATCH</span>
                                                    </div>
                                                    <span className="text-slate-900 font-bold text-xl">
                                                        {prizes.find(p => !p.isNoWin)?.name || "Win!"}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Footer/Controls */}
                                        <div className="w-full space-y-3 z-10">
                                            <div
                                                className="h-10 rounded-full w-full shadow-lg flex items-center justify-center font-bold uppercase tracking-wider"
                                                style={{
                                                    backgroundColor: activeBranding.accent_color || activeBranding.secondary_color || "#facc15",
                                                    color: "#0f172a"
                                                }}
                                            >
                                                {selectedGame === "wheel" ? t('spin_button') : "REVEAL"}
                                            </div>
                                            {canHideBranding ? (
                                                /* Plan supports branding removal — no footer shown */
                                                null
                                            ) : (
                                                /* Trial/Monthly — show branding + upgrade badge */
                                                <div className="space-y-1">
                                                    <p className="text-xs text-white/60">{t('create_powered_by')}</p>
                                                    <div className="flex items-center justify-center gap-1">
                                                        <Lock className="w-3 h-3 text-amber-400" />
                                                        <p className="text-[10px] text-amber-400/80">Upgrade to remove</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Cropper Modal */}
            <ImageCropper
                imageSrc={tempImageForCrop}
                onCropComplete={handleCropComplete}
                onCancel={handleCropCancel}
                open={showCropper}
            />
        </div>
    );
}