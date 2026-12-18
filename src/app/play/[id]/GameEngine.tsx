"use client";

import { useState, useRef, useMemo, useEffect, useCallback } from "react";
import { Gift, CheckCircle, Home, Frown } from "lucide-react";
import SpinWheel, { SpinWheelRef, Segment } from "./SpinWheel";
import ScratchCard from "./ScratchCard";
import WinModal from "./WinModal";
import LossModal from "./LossModal";
import SocialTasksModal from "./SocialTasksModal";
import type { GameEngineProps, Prize } from "@/types";
import { checkPlayEligibility, recordPlay } from "@/app/actions/play-tracking";
import { determineResult } from "@/app/actions/submit-lead";
import { useLanguage } from "@/context/LanguageContext";

// Interleave winning and losing segments for even distribution
function interleaveSegments(winners: Segment[], losers: Segment[]): Segment[] {
    const result: Segment[] = [];
    const total = winners.length + losers.length;

    const winnerPositions: number[] = [];
    const spacing = total / winners.length;

    for (let i = 0; i < winners.length; i++) {
        winnerPositions.push(Math.round(i * spacing));
    }

    let winnerIndex = 0;
    let loserIndex = 0;

    for (let i = 0; i < total; i++) {
        if (winnerPositions.includes(i) && winnerIndex < winners.length) {
            result.push(winners[winnerIndex++]);
        } else if (loserIndex < losers.length) {
            result.push(losers[loserIndex++]);
        } else if (winnerIndex < winners.length) {
            result.push(winners[winnerIndex++]);
        }
    }

    return result;
}

// Generate a client-side canvas fingerprint for anti-cheat
function getClientFingerprint(): string {
    if (typeof window === 'undefined') return '';
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.textBaseline = 'top';
        ctx.font = '14px Arial';
        ctx.fillText('fp', 2, 2);
    }
    const parts = [
        navigator.language,
        screen.width + 'x' + screen.height,
        screen.colorDepth,
        new Date().getTimezoneOffset(),
        canvas.toDataURL().slice(-50),
    ];
    let hash = 0;
    const str = parts.join('|');
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash).toString(36);
}

export default function GameEngine({
    campaignId,
    campaignName,
    gameType,
    prizes,
    branding,
    socialRequirements,
    hideBranding = false,
    campaignStatus = "active",
}: GameEngineProps) {
    const { t } = useLanguage();
    const [showWinModal, setShowWinModal] = useState(false);
    const [showLossModal, setShowLossModal] = useState(false);
    const [showSocialModal, setShowSocialModal] = useState(false);

    // === GAME LOCK: Prevent multiple spins ===
    const [isGameLocked, setIsGameLocked] = useState(false);
    const [isGameOver, setIsGameOver] = useState(false);

    // === WINNER STATE: Distinguish Just Won vs Returning ===
    const [isSessionWinner, setIsSessionWinner] = useState(false);
    const [isReturningWinner, setIsReturningWinner] = useState(false);
    const [isReturningUser, setIsReturningUser] = useState(false);
    const [savedRedemptionCode, setSavedRedemptionCode] = useState<string | null>(null);

    // === SERVER-SIDE ANTI-CHEAT STATE ===
    const [serverChecked, setServerChecked] = useState(false);

    // Check if there are social requirements
    const hasSocial = socialRequirements && (socialRequirements.instagram_url || socialRequirements.google_maps_url);
    const [socialVerified, setSocialVerified] = useState(!hasSocial);

    const [wonPrize, setWonPrize] = useState<Prize | null>(null);
    const [redemptionCode, setRedemptionCode] = useState<string | null>(null);

    const spinWheelRef = useRef<SpinWheelRef>(null);

    // === ELIGIBILITY CHECK ON MOUNT (localStorage + server) ===
    useEffect(() => {
        const checkEligibility = async () => {
            // 1. Quick localStorage check first (instant UX)
            if (typeof window !== 'undefined') {
                const localKey = `campaign_${campaignId}_status`;
                const codeKey = `campaign_${campaignId}_code`;
                const status = localStorage.getItem(localKey);

                if (status === 'claimed') {
                    setIsReturningWinner(true);
                    setIsReturningUser(true);
                    const code = localStorage.getItem(codeKey);
                    if (code) setSavedRedemptionCode(code);
                    setIsGameLocked(true);
                    setServerChecked(true);
                    return;
                } else if (status === 'played_loss') {
                    setIsGameOver(true);
                    setIsReturningUser(true);
                    setIsGameLocked(true);
                    setServerChecked(true);
                    return;
                } else if (status === 'awaiting_claim') {
                    const savedPrize = localStorage.getItem(`campaign_${campaignId}_prize`);
                    if (savedPrize) {
                        try {
                            const prize = JSON.parse(savedPrize);
                            setWonPrize(prize);
                            if (hasSocial && !socialVerified) {
                                setShowSocialModal(true);
                            } else {
                                setShowWinModal(true);
                            }
                            setIsGameLocked(true);
                            setServerChecked(true);
                            return;
                        } catch (e) {
                            // Corrupted data — continue to server check
                        }
                    }
                }
            }

            // 2. Server-side check (catches incognito / cache clearing)
            try {
                const fp = getClientFingerprint();
                const result = await checkPlayEligibility(campaignId, fp);

                if (!result.canPlay) {
                    setIsGameLocked(true);

                    if (result.reason === 'already_won') {
                        setIsReturningWinner(true);
                        setIsReturningUser(true);
                        if (result.existingCode) {
                            setSavedRedemptionCode(result.existingCode);
                        }
                        // Sync localStorage so future visits are instant
                        if (typeof window !== 'undefined') {
                            localStorage.setItem(`campaign_${campaignId}_status`, 'claimed');
                            if (result.existingCode) {
                                localStorage.setItem(`campaign_${campaignId}_code`, result.existingCode);
                            }
                        }
                    } else if (result.reason === 'already_played') {
                        setIsGameOver(true);
                        setIsReturningUser(true);
                        if (typeof window !== 'undefined') {
                            localStorage.setItem(`campaign_${campaignId}_status`, 'played_loss');
                        }
                    }
                }
            } catch (err) {
                // Fail open — let them play if server check fails
            }

            setServerChecked(true);
        };

        checkEligibility();
    }, [campaignId]);

    // Resolve colors with fallbacks
    const primaryColor = branding.primary_color || "#8B5CF6";
    const secondaryColor = branding.secondary_color || "#3B82F6";
    const accentColor = branding.accent_color || "#facc15";

    const isSpinWheel = gameType === "spin_wheel";

    // Get segment count from branding (set in PrizeManager), default to 8
    const segmentCount = (branding as any).segment_count || 8;

    // Generate wheel segments with interleaving
    const segments = useMemo((): Segment[] => {
        const winningPrizes = prizes.filter(p => !p.isBuffer && !p.isNoWin);
        const tryAgainPrize = prizes.find(p => p.isBuffer || p.isNoWin);

        const winCount = winningPrizes.length;
        const loseCount = Math.max(0, segmentCount - winCount);

        const winners: Segment[] = winningPrizes.map((p, i) => ({
            id: p.id,
            name: p.name,
            percentage: p.percentage || p.chance || 0,
            type: 'win' as const,
            color: i % 2 === 0 ? primaryColor : secondaryColor,
            isBuffer: false,
        }));

        const losers: Segment[] = [];
        const losePercentage = tryAgainPrize?.percentage || tryAgainPrize?.chance || 0;
        const perLoserPercentage = loseCount > 0 ? losePercentage / loseCount : 0;

        for (let i = 0; i < loseCount; i++) {
            losers.push({
                id: 1000 + i,
                name: t("prize_try_again"),
                percentage: perLoserPercentage,
                type: 'lose' as const,
                color: '#374151',
                isBuffer: true,
            });
        }

        return interleaveSegments(winners, losers);
    }, [prizes, segmentCount, primaryColor, secondaryColor]);

    // Handle Interaction (Gate Logic)
    const handleInteract = async (): Promise<boolean> => {
        return true;
    };

    const handleSocialComplete = () => {
        setSocialVerified(true);
        setShowSocialModal(false);

        setShowWinModal(true);
    };

    // === SERVER-SIDE DETERMINATION for SpinWheel ===
    // Called by SpinWheel before animation — returns segment index to land on
    const handleDetermineResult = useCallback(async (): Promise<number | null> => {
        try {
            const result = await determineResult(campaignId);
            if (result.error) return null;

            // The server returns segmentIndex based on the campaign's prizes array.
            // We need to map that to our interleaved segments array.
            const serverPrizeIndex = result.segmentIndex;
            const campaignPrizes: Prize[] = prizes;
            const targetPrize = campaignPrizes[serverPrizeIndex];

            if (!targetPrize) return null;

            if (result.isWin) {
                // Find the matching winning segment
                const segIdx = segments.findIndex(
                    s => s.type === 'win' && s.name === targetPrize.name
                );
                return segIdx >= 0 ? segIdx : null;
            } else {
                // Find any "Try Again" / buffer segment
                const segIdx = segments.findIndex(
                    s => s.type === 'lose' || s.isBuffer
                );
                return segIdx >= 0 ? segIdx : null;
            }
        } catch {
            return null; // Fall back to client-side
        }
    }, [campaignId, prizes, segments]);

    // Handle spin result — records play server-side
    const handleWin = useCallback(async (segment: Segment) => {
        // === LOCK GAME IMMEDIATELY ===
        setIsGameLocked(true);

        const isLoss = segment.type === 'lose' || segment.isBuffer === true || segment.name === 'Try Again' || segment.name === t("prize_try_again");
        const fp = getClientFingerprint();

        if (isLoss) {
            // Record loss server-side (fire and forget)
            recordPlay(campaignId, "lost", null, fp);

            // Persist loss state locally
            if (typeof window !== 'undefined') {
                localStorage.setItem(`campaign_${campaignId}_status`, 'played_loss');
            }

            setShowLossModal(true);
        } else {
            // Convert segment to Prize format
            const prize: Prize = {
                id: segment.id,
                name: segment.name,
                percentage: segment.percentage,
                isBuffer: false,
            };

            // Persist winner state BEFORE modal interaction
            if (typeof window !== 'undefined') {
                localStorage.setItem(`campaign_${campaignId}_status`, 'awaiting_claim');
                localStorage.setItem(`campaign_${campaignId}_prize`, JSON.stringify(prize));
            }

            setWonPrize(prize);
            if (hasSocial && !socialVerified) {
                setShowSocialModal(true);
            } else {
                setShowWinModal(true);
            }
        }
    }, [campaignId]);

    // Handle loss modal finish — show Game Over status card
    const handleLossFinish = () => {
        setShowLossModal(false);
        setIsGameOver(true);
    };

    // Win modal should NOT be closable until claimed
    const handleCloseWinModal = () => {
        // Intentionally empty — modal is unclosable until claim
    };

    const handleCodeGenerated = (code: string) => {
        setRedemptionCode(code);
        if (typeof window !== 'undefined') {
            localStorage.setItem(`campaign_${campaignId}_code`, code);
        }
    };

    // Called when user successfully claims prize — records win server-side
    const handleClaimed = () => {
        setIsSessionWinner(true);
        setShowWinModal(false);

        // Record the win server-side with redemption code
        const fp = getClientFingerprint();
        if (redemptionCode) {
            recordPlay(campaignId, "won", redemptionCode, fp);
        }
    };

    return (
        <>
        {/* Arizonia font import */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Arizonia&display=swap" rel="stylesheet" />
        <div
            className="w-full flex flex-col items-center relative bg-cover bg-center"
            style={{
                height: '100dvh',
                maxHeight: '100dvh',
                overflow: 'hidden',
                backgroundImage: branding.background_url ? `url('${branding.background_url}')` : undefined,
                backgroundColor: branding.background_url ? undefined : '#0f172a',
            }}
        >
            {/* Background Overlay */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: branding.background_url
                        ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)'
                        : `radial-gradient(ellipse at center, ${primaryColor}15 0%, transparent 70%)`,
                }}
            />

            {/* Logo */}
            {branding.logo_url && (
                <div className="relative z-10 shrink-0 pt-4 pb-2 flex justify-center">
                    <img
                        src={branding.logo_url}
                        alt="Brand Logo"
                        className="h-20 sm:h-24 w-auto object-contain drop-shadow-lg"
                    />
                </div>
            )}

            {/* Main Game Area */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-lg px-4" style={{ overflow: 'visible', minHeight: 0 }}>
                {campaignStatus && campaignStatus !== "active" ? (
                    <div
                        className="w-full max-w-md p-8 rounded-3xl text-center animate-fade-in"
                        style={{
                            background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                        }}
                    >
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
                            <Frown className="w-12 h-12 text-gray-400" />
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-3">
                            {campaignStatus === "paused"
                                ? t("play_campaign_paused")
                                : campaignStatus === "inactive"
                                    ? t("play_campaign_inactive")
                                    : t("play_game_not_found")}
                        </h2>

                        <p className="text-gray-400 mb-6">
                            {campaignStatus === "paused"
                                ? t("play_campaign_paused_desc")
                                : campaignStatus === "inactive"
                                    ? t("play_campaign_inactive_desc")
                                    : t("play_game_not_found_desc")}
                        </p>

                        <a
                            href="/"
                            className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-white font-semibold shadow-md transition-all hover:scale-105 active:scale-95"
                            style={{
                                backgroundColor: primaryColor,
                                boxShadow: `0 4px 20px ${primaryColor}40`
                            }}
                        >
                            <Home className="w-5 h-5" />
                            {t("play_back_to_home_btn")}
                        </a>
                    </div>
                ) : !serverChecked ? (
                    /* === LOADING: Server eligibility check in progress === */
                    <div className="flex items-center justify-center min-h-[300px]">
                        <div className="text-center space-y-4">
                            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />
                            <p className="text-white/60 text-sm">{t("play_loading")}</p>
                        </div>
                    </div>

                ) : isSessionWinner ? (
                    /* === JUST WON: CELEBRATION VIEW === */
                    <div
                        className="w-full max-w-md p-8 rounded-3xl text-center"
                        style={{
                            background: 'linear-gradient(145deg, rgba(255,215,0,0.15), rgba(255,255,255,0.08))',
                            backdropFilter: 'blur(20px)',
                            border: '2px solid rgba(255, 215, 0, 0.4)',
                            boxShadow: '0 0 60px rgba(255, 215, 0, 0.3), 0 20px 60px rgba(0,0,0,0.4)',
                        }}
                    >
                        <div
                            className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
                            style={{
                                background: 'linear-gradient(145deg, #ffd700, #ffec8b)',
                                boxShadow: '0 0 30px rgba(255, 215, 0, 0.5)'
                            }}
                        >
                            <span className="text-5xl">🎉</span>
                        </div>

                        <h2 className="text-3xl font-bold text-white mb-2">
                            {t("play_congrats")}
                        </h2>

                        <p className="text-xl text-yellow-200 mb-6">
                            {t("play_you_won_lbl")} <span className="font-bold">{wonPrize?.name}</span>
                        </p>

                        <div
                            className="bg-slate-800/50 border border-slate-700 py-6 px-6 rounded-xl mb-6 text-center shadow-lg"
                        >
                            <p className="text-slate-300 font-medium mb-4">{t("play_win_code_ready")}</p>

                            <div className="flex items-center justify-center space-x-2">
                                <div className="bg-black/50 border border-slate-700 px-6 py-3 rounded-lg text-2xl md:text-3xl font-mono font-bold tracking-widest text-white shadow-inner flex-1 select-all">
                                    {redemptionCode || savedRedemptionCode}
                                </div>
                            </div>

                            <p className="text-amber-400 text-sm font-medium mt-4">
                                {t("play_win_screenshot_warning")}
                            </p>
                        </div>
                    </div>

                ) : isGameOver ? (
                    /* === GAME OVER: LOSS STATUS CARD === */
                    <div
                        className="w-full max-w-md p-8 rounded-3xl text-center"
                        style={{
                            background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                        }}
                    >
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
                            <Frown className="w-12 h-12 text-gray-400" />
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-3">
                            {isReturningUser ? t("play_already_played") : t("play_better_luck")}
                        </h2>

                        <p className="text-gray-400 mb-6">
                            {isReturningUser
                                ? t("play_used_daily")
                                : t("play_didnt_win")}
                        </p>

                        <a
                            href="/"
                            className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-white font-semibold"
                            style={{
                                backgroundColor: primaryColor,
                                boxShadow: `0 4px 20px ${primaryColor}40`
                            }}
                        >
                            <Home className="w-5 h-5" />
                            {t("play_back_to_home_btn")}
                        </a>
                    </div>

                ) : isReturningWinner ? (
                    /* === RETURNING USER: STATUS CARD === */
                    <div
                        className="w-full max-w-md p-8 rounded-3xl text-center"
                        style={{
                            background: 'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                        }}
                    >
                        <div
                            className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${primaryColor}30` }}
                        >
                            <CheckCircle
                                className="w-12 h-12"
                                style={{ color: primaryColor }}
                            />
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-3">
                            {t("play_welcome_back_title")}
                        </h2>

                        <p className="text-gray-300 mb-6">
                            {t("play_win_toast_already_claimed")}
                        </p>

                        <div
                            className="bg-slate-800/50 border border-slate-700 py-6 px-6 rounded-xl mb-6 text-center shadow-lg"
                        >
                            <p className="text-slate-300 font-medium mb-4">{t("play_prev_code")}</p>

                            <div className="flex items-center justify-center space-x-2">
                                <div className="bg-black/50 border border-slate-700 px-6 py-3 rounded-lg text-2xl md:text-3xl font-mono font-bold tracking-widest text-white shadow-inner flex-1 select-all">
                                    {savedRedemptionCode || redemptionCode}
                                </div>
                            </div>

                            <p className="text-slate-400 text-sm mt-4">
                                {t("play_show_to_staff")}
                            </p>
                        </div>
                    </div>

                ) : isSpinWheel ? (
                    <>
                    {/* Title Wrapper (flex-1 balances with bottom spacer to center the wheel) */}
                    <div className="flex-1 flex flex-col items-center justify-center w-full min-h-[60px]">
                        <h1
                            style={{
                                fontFamily: "'Arizonia', cursive",
                                fontWeight: 400,
                                fontSize: 'clamp(2.8rem, 10vw, 4.5rem)',
                                letterSpacing: '0.02em',
                                color: '#FFFFFF',
                                textShadow: `
                                    0 0 10px rgba(255, 215, 0, 0.5),
                                    0 0 20px rgba(255, 215, 0, 0.3),
                                    0 0 40px rgba(255, 215, 0, 0.15),
                                    0 2px 4px rgba(0, 0, 0, 0.8)
                                `,
                                lineHeight: 1.2,
                                margin: 0,
                                textAlign: 'center',
                            }}
                        >
                            {campaignName}
                        </h1>
                    </div>
                    {/* Wheel Wrapper (shrink-0 keeps its size) */}
                    <div className="shrink-0 w-full flex flex-col items-center justify-center">
                        <SpinWheel
                            ref={spinWheelRef}
                            segments={segments}
                            primaryColor={primaryColor}
                            secondaryColor={secondaryColor}
                            accentColor={accentColor}
                            onWin={handleWin}
                            onInteract={handleInteract}
                            locked={isGameLocked}
                            onDetermineResult={handleDetermineResult}
                        />
                    </div>
                    {/* Bottom Spacer (flex-1 balances with title wrapper) */}
                    <div className="flex-1 w-full" />
                    </>
                ) : (
                    <div className="w-full max-w-md aspect-square mx-auto">
                        <ScratchCard
                            prizes={prizes}
                            primaryColor={primaryColor}
                            secondaryColor={secondaryColor}
                            accentColor={accentColor}
                            onWin={(p) => handleWin({
                                id: p.id,
                                name: p.name,
                                percentage: p.percentage,
                                type: p.isBuffer ? 'lose' : 'win',
                                color: primaryColor,
                                isBuffer: p.isBuffer
                            })}
                            onInteract={handleInteract}
                        />
                    </div>
                )}
            </main>

            {/* Footer — hidden for plans that include branding removal */}
            {!hideBranding && (
                <footer className="fixed bottom-4 left-0 w-full flex justify-center z-[100] pointer-events-none">
                    <div className="bg-black/20 backdrop-blur-md px-4 py-1 rounded-full border border-white/10 shadow-lg pointer-events-auto">
                        <p className="text-white/90 text-xs sm:text-sm font-medium tracking-wide drop-shadow-md">
                            {t("create_powered_by").split("The Win Spot")[0]}
                            <a
                                href="https://www.thewinspot.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-white/40 underline-offset-2 hover:text-white hover:decoration-white transition-colors"
                            >
                                The Win Spot
                            </a>
                            {t("create_powered_by").split("The Win Spot")[1]}
                        </p>
                    </div>
                </footer>
            )}

            {/* Social Tasks Modal */}
            {socialRequirements && (
                <SocialTasksModal
                    isOpen={showSocialModal}
                    onClose={() => setShowSocialModal(false)}
                    requirements={socialRequirements}
                    primaryColor={primaryColor}
                    onComplete={handleSocialComplete}
                />
            )}

            {/* Win Modal */}
            <WinModal
                isOpen={showWinModal}
                onClose={handleCloseWinModal}
                prize={wonPrize}
                campaignId={campaignId}
                campaignName={campaignName}
                gameType={gameType}
                primaryColor={primaryColor}
                onCodeGenerated={handleCodeGenerated}
                onClaimed={handleClaimed}
            />

            {/* Loss Modal */}
            <LossModal
                isOpen={showLossModal}
                onClose={handleLossFinish}
                primaryColor={primaryColor}
            />
        </div>
        </>
    );
}