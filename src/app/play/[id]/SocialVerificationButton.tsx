"use client";

import { useState, useEffect, useRef } from "react";
import { Loader2, Check, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export type SocialActionKey = "instagram" | "tiktok" | "google";

export interface SocialAction {
    key: SocialActionKey;
    label: string;
    url: string;
    icon: React.ReactNode;
}

interface SocialVerificationButtonProps {
    action: SocialAction;
    disabled: boolean;
    primaryColor: string;
    onComplete: (key: string) => void;
}

type VerificationStatus = 'idle' | 'opening' | 'waiting' | 'checking' | 'done';

// Realistic wait times per platform (ms)
// Adds ±1s randomness so it doesn't feel scripted
const WAIT_TIMES: Record<SocialActionKey, { base: number; jitter: number }> = {
    instagram: { base: 8000, jitter: 2000 },  // 7-10s — open app, find profile, tap follow
    tiktok:    { base: 8000, jitter: 2000 },  // 7-10s — same as instagram
    google:    { base: 15000, jitter: 3000 },  // 13.5-18s — open maps, find business, leave review
};

export default function SocialVerificationButton({
    action,
    disabled,
    primaryColor,
    onComplete,
}: SocialVerificationButtonProps) {
    const { t } = useLanguage();
    const [status, setStatus] = useState<VerificationStatus>('idle');
    const timeRemainingRef = useRef(0);
    const lastTickRef = useRef(Date.now());

    useEffect(() => {
        if (status === 'opening') {
            const timer = setTimeout(() => {
                setStatus('waiting');
                lastTickRef.current = Date.now();
            }, 1200); // Slightly longer "opening" phase for realism
            return () => clearTimeout(timer);
        }

        if (status === 'waiting') {
            let frameId: number;

            const tick = () => {
                const now = Date.now();
                const delta = now - lastTickRef.current;
                lastTickRef.current = now;

                // Only tick down if the tab is visible. Capping delta at 100ms 
                // prevents massive leaps when coming back from background.
                const isVisible = typeof document !== 'undefined' && document.visibilityState === 'visible';
                const safeDelta = Math.min(delta, 100);

                if (isVisible) {
                    timeRemainingRef.current -= safeDelta;
                    if (timeRemainingRef.current <= 0) {
                        setStatus('checking');
                        return;
                    }
                }
                
                frameId = requestAnimationFrame(tick);
            };

            frameId = requestAnimationFrame(tick);
            return () => cancelAnimationFrame(frameId);
        }

        if (status === 'checking') {
            // "Verifying..." phase — feels like an actual API check
            const timer = setTimeout(() => {
                setStatus('done');
                onComplete(action.key);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [status, action.key, onComplete]);

    const handleClick = () => {
        if (status !== 'idle' || disabled) return;
        
        // Open the link in a new tab
        window.open(action.url, "_blank", "noopener,noreferrer");

        // Set platform-specific wait time with randomness
        const config = WAIT_TIMES[action.key];
        const waitTime = config.base + (Math.random() * config.jitter) - (config.jitter / 2);
        timeRemainingRef.current = waitTime;
        lastTickRef.current = Date.now();
        setStatus('opening');
    };

    const getStatusText = () => {
        const platformName = action.key === 'instagram'
            ? t("play_sv_instagram")
            : action.key === 'tiktok'
                ? t("play_sv_tiktok")
                : t("play_sv_google");
                
        const actionVerb = action.key === 'google'
            ? t("play_sv_action_review")
            : t("play_sv_action_follow");
        
        switch (status) {
            case 'idle':
                return action.label;
            case 'opening':
                return t("play_sv_opening").replace("{platformName}", platformName);
            case 'waiting':
                return t("play_sv_waiting").replace("{actionVerb}", actionVerb);
            case 'checking':
                return t("play_sv_verifying_platform").replace("{platformName}", platformName);
            case 'done':
                if (action.key === 'google') return t("play_sv_confirmed_google");
                return t("play_sv_confirmed_follow").replace("{platformName}", platformName);
        }
    };

    const isCompleted = status === 'done';
    const isActive = status !== 'idle' && status !== 'done';

    return (
        <button
            onClick={handleClick}
            disabled={isCompleted || disabled}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all overflow-hidden relative ${
                isCompleted
                    ? "bg-green-500/20 border-green-500/50"
                    : isActive
                        ? "bg-slate-800 border-slate-500 shadow-inner"
                        : "bg-slate-900 border-slate-700 hover:border-slate-500 hover:bg-slate-800"
            } ${(isCompleted || (disabled && status === 'idle')) ? "opacity-50" : ""}`}
        >
            {/* Icon Circle */}
            <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors z-10 ${
                    isCompleted ? "bg-green-500" : isActive ? "bg-slate-700" : "bg-slate-800"
                }`}
                style={(!isCompleted && !isActive && !disabled) ? { backgroundColor: `${primaryColor}30` } : {}}
            >
                {isCompleted ? (
                    <Check className="w-5 h-5 text-white" />
                ) : isActive ? (
                    <Loader2 className="w-5 h-5 text-white animate-spin" />
                ) : (
                    <span style={{ color: primaryColor }}>{action.icon}</span>
                )}
            </div>

            {/* Text Content */}
            <div className="flex-1 text-left font-medium text-white relative h-6 overflow-hidden z-10">
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                        key={status}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="absolute inset-0 flex items-center whitespace-nowrap text-sm sm:text-base"
                    >
                        {getStatusText()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* External Link Icon */}
            {status === 'idle' && (
                <ExternalLink className="w-4 h-4 text-slate-500 shrink-0 z-10" />
            )}

            {/* Progress Bar */}
            {status === 'waiting' && (
                 <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: timeRemainingRef.current / 1000, ease: "linear" }}
                    className="absolute bottom-0 left-0 h-[2px] bg-white/20 z-0"
                 />
            )}
        </button>
    );
}