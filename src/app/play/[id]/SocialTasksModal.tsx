"use client";

import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Instagram, Star, Check, Lock } from "lucide-react";
import SocialVerificationButton, { SocialAction } from "./SocialVerificationButton";
import { useLanguage } from "@/context/LanguageContext";

interface SocialRequirements {
    instagram_url?: string;
    google_maps_url?: string;
    tiktok_url?: string;
}

interface SocialTasksModalProps {
    isOpen: boolean;
    onClose: () => void;
    requirements: SocialRequirements;
    primaryColor: string;
    onComplete: () => void;
}

export default function SocialTasksModal({
    isOpen,
    onClose,
    requirements,
    primaryColor,
    onComplete,
}: SocialTasksModalProps) {
    const { t } = useLanguage();
    const [completedActions, setCompletedActions] = useState<Set<string>>(new Set());
    const [isVerifying, setIsVerifying] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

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
            label: t("play_sv_action_google"),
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

    // Auto-advance logic
    useEffect(() => {
        if (allActionsCompleted && !hasAdvancedRef.current) {
            hasAdvancedRef.current = true;
            setIsVerifying(true);
            setTimeout(() => {
                setIsVerifying(false);
                setIsSuccess(true);
                setTimeout(() => {
                    onComplete();
                }, 1000);
            }, 800);
        }
    }, [allActionsCompleted, onComplete]);

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-white">
                <DialogHeader className="items-center text-center space-y-4">
                    <div
                        className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${primaryColor}30` }}
                    >
                        {isSuccess ? (
                            <Check className="w-8 h-8" style={{ color: primaryColor }} />
                        ) : (
                            <Lock className="w-8 h-8" style={{ color: primaryColor }} />
                        )}
                    </div>
                    <DialogTitle className="text-2xl font-bold text-white">
                        {isSuccess ? t("play_st_unlocked") : t("play_st_title")}
                    </DialogTitle>
                    <DialogDescription className="text-slate-300">
                        {isSuccess
                            ? t("play_st_ready")
                            : t("play_st_desc")}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    {/* Action Buttons */}
                    {requiredActions.map((action) => (
                        <SocialVerificationButton
                            key={action.key}
                            action={action}
                            disabled={isSuccess}
                            primaryColor={primaryColor}
                            onComplete={handleActionComplete}
                        />
                    ))}

                    {/* Verify Button (Disabled/Visual Status) */}
                    <Button
                        disabled={true}
                        className="w-full h-14 text-lg font-bold mt-4 transition-all"
                        style={{
                            backgroundColor: (isSuccess || isVerifying) ? primaryColor : undefined,
                            opacity: (isSuccess || isVerifying) ? 1 : 0.5,
                        }}
                    >
                        {isVerifying ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="w-5 h-5 animate-spin" />
                                {t("play_unlocking")}
                            </span>
                        ) : isSuccess ? (
                            <span className="flex items-center gap-2">
                                <Check className="w-5 h-5" />
                                {t("play_success")}
                            </span>
                        ) : (
                            t("play_st_unlock_btn")
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
