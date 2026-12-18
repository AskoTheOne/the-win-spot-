"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Lock, Instagram, Star, Check } from "lucide-react";
import SocialVerificationButton, { SocialAction } from "./SocialVerificationButton";
import { useLanguage } from "@/context/LanguageContext";

interface SocialRequirements {
    instagram_url?: string;
    google_maps_url?: string;
    tiktok_url?: string;
}

interface SocialGateProps {
    requirements: SocialRequirements;
    primaryColor: string;
    secondaryColor: string;
    logoUrl?: string | null;
    campaignName: string;
    onUnlock: () => void;
    hideBranding?: boolean;
}

export default function SocialGate({
    requirements,
    primaryColor,
    secondaryColor,
    logoUrl,
    campaignName,
    onUnlock,
    hideBranding = false,
}: SocialGateProps) {
    const { t } = useLanguage();
    const [completedActions, setCompletedActions] = useState<Set<string>>(new Set());
    const [isVerifying, setIsVerifying] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);

    // Determine required actions
    const requiredActions: SocialAction[] = [];

    if (requirements.instagram_url) {
        requiredActions.push({
            key: "instagram",
            label: t("play_sv_action_instagram"),
            url: requirements.instagram_url,
            icon: <Instagram className="w-5 h-5" />,
        });
    }

    if (requirements.google_maps_url) {
            requiredActions.push({
                key: "google",
                label: t("play_sv_action_google_maps"),
                url: requirements.google_maps_url,
                icon: <Star className="w-5 h-5" />,
            });
        }

    if (requirements.tiktok_url) {
        requiredActions.push({
            key: "tiktok",
            label: t("play_sv_action_tiktok"),
            url: requirements.tiktok_url,
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
            ),
        });
    }

    const allActionsCompleted = requiredActions.length > 0 && requiredActions.every((action) => completedActions.has(action.key));
    const hasAdvancedRef = useRef(false);

    const handleActionComplete = (key: string) => {
        setCompletedActions((prev) => {
            const newSet = new Set(Array.from(prev));
            newSet.add(key);
            return newSet;
        });
    };

    // Auto-advance when all checked
    useEffect(() => {
        if (allActionsCompleted && !hasAdvancedRef.current) {
            hasAdvancedRef.current = true;
            setIsVerifying(true);
            setTimeout(() => {
                setIsVerifying(false);
                setIsUnlocked(true);
                setTimeout(() => {
                    onUnlock();
                }, 1000);
            }, 800);
        }
    }, [allActionsCompleted, onUnlock]);

    return (
        <div
            className="min-h-screen flex flex-col relative overflow-hidden"
            style={{
                background: `linear-gradient(180deg, ${primaryColor}30 0%, ${secondaryColor || primaryColor}15 30%, #0f172a 100%)`,
            }}
        >
            {/* Background Effects */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${primaryColor}25 0%, transparent 60%)`,
                }}
            />

            {/* Blurred Game Preview Behind */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className="w-64 h-64 sm:w-80 sm:h-80 rounded-full opacity-30"
                    style={{
                        background: `conic-gradient(from 0deg, #ef4444, #f97316, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)`,
                        filter: "blur(20px)",
                    }}
                />
            </div>

            {/* Lock Overlay */}
            <div className="absolute inset-0 backdrop-blur-sm bg-slate-950/60" />

            {/* Content */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">
                {/* Logo */}
                {logoUrl && (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mb-6 rounded-2xl bg-white/10 backdrop-blur-sm overflow-hidden border border-white/20 shadow-lg">
                        <img
                            src={logoUrl}
                            alt="Logo"
                            className="w-full h-full object-contain p-2"
                        />
                    </div>
                )}

                {/* Unlock Card */}
                <Card className="bg-slate-900/90 border-slate-700 text-white max-w-md w-full backdrop-blur-lg">
                    <CardHeader className="text-center pb-2">
                        <div
                            className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${primaryColor}30` }}
                        >
                            {isUnlocked ? (
                                <Check className="w-8 h-8" style={{ color: primaryColor }} />
                            ) : (
                                <Lock className="w-8 h-8" style={{ color: primaryColor }} />
                            )}
                        </div>
                        <CardTitle className="text-2xl font-bold">
                            {isUnlocked ? t("play_sg_unlocked") : t("play_sg_title")}
                        </CardTitle>
                        <p className="text-slate-400 mt-2">
                            {isUnlocked
                                ? t("play_sg_ready")
                                : `${t("play_sg_action_prefix")} ${campaignName}`}
                        </p>
                    </CardHeader>

                    <CardContent className="space-y-4 pt-4">
                        {/* Action Buttons */}
                        {requiredActions.map((action) => (
                            <SocialVerificationButton
                                key={action.key}
                                action={action}
                                disabled={isUnlocked}
                                primaryColor={primaryColor}
                                onComplete={handleActionComplete}
                            />
                        ))}

                        {/* Verify Button (Disabled/Visual Status) */}
                        <Button
                            disabled={true}
                            className="w-full h-14 text-lg font-bold mt-6 transition-all"
                            style={{
                                backgroundColor: (isUnlocked || isVerifying) ? primaryColor : undefined,
                                opacity: (isUnlocked || isVerifying) ? 1 : 0.5,
                            }}
                        >
                            {isVerifying ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    {t("play_unlocking")}
                                </span>
                            ) : isUnlocked ? (
                                <span className="flex items-center gap-2">
                                    <Check className="w-5 h-5" />
                                    {t("play_verified")}
                                </span>
                            ) : (
                                t("play_sg_unlock_btn")
                            )}
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Footer — hidden for plans that include branding removal */}
            {!hideBranding && (
                <footer className="relative z-10 w-full px-4 py-6 text-center">
                    <p className="text-slate-500 text-xs sm:text-sm">
                        Powered by{" "}
                        <a
                            href="https://www.thewinspot.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline decoration-current/40 underline-offset-2 hover:opacity-80 transition-opacity"
                            style={{ color: primaryColor }}
                        >
                            The Win Spot
                        </a>
                    </p>
                </footer>
            )}
        </div>
    );
}
