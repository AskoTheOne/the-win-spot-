"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import ReactCanvasConfetti from "react-canvas-confetti";
import { useLanguage } from "@/context/LanguageContext";

interface Prize {
    id: number;
    name: string;
    weight?: number; // Legacy
    percentage?: number; // New: 0-100
    chance?: number; // Calculated
    isNoWin?: boolean; // Legacy
    isBuffer?: boolean; // New
}

interface ScratchCardProps {
    prizes: Prize[];
    primaryColor: string;
    secondaryColor: string;
    accentColor?: string;
    onWin: (prize: Prize) => void;
    onInteract?: () => Promise<boolean>;
    scratchImage?: string; // Optional PNG for "SCRATCH ME"
}

export default function ScratchCard({
    prizes,
    primaryColor,
    secondaryColor,
    accentColor,
    onWin,
    onInteract,
    scratchImage
}: ScratchCardProps) {
    const { t } = useLanguage();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const confettiRef = useRef<((options?: object) => void) | null>(null);

    const [isScratching, setIsScratching] = useState(false);
    const [scratchedPercent, setScratchedPercent] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);
    // SPOILER FIX: Hide prize content until canvas foil is ready
    const [isFoilReady, setIsFoilReady] = useState(false);
    const [wonPrize, setWonPrize] = useState<Prize | null>(null);
    const [isUnlocked, setIsUnlocked] = useState(false);

    const REVEAL_THRESHOLD = 65;

    const onInitConfetti = ({ confetti }: { confetti: (options?: object) => void }) => {
        confettiRef.current = confetti;
    };

    // Select winner based on percentage, weight, or chance
    const selectWinner = useCallback((): Prize => {
        const totalWeight = prizes.reduce((sum, p) => sum + (p.percentage || p.weight || p.chance || 1), 0);
        const random = Math.random() * totalWeight;
        let cumulative = 0;

        for (const prize of prizes) {
            cumulative += prize.percentage || prize.weight || prize.chance || 1;
            if (random <= cumulative) {
                return prize;
            }
        }
        return prizes[prizes.length - 1];
    }, [prizes]);

    // Initialize canvas with premium "Silver Foil" texture
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const container = containerRef.current;
        if (container) {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        }

        // === COVER IMAGE (PREMIUM ASSET) ===
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            // Draw image to fill the canvas
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            setIsFoilReady(true);
        };
        img.onerror = () => {
            console.error("Failed to load scratch cover.");
            // Simple fallback: Gold gradient
            const fallbackGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            fallbackGradient.addColorStop(0, '#ffd700');
            fallbackGradient.addColorStop(1, '#b8860b');
            ctx.fillStyle = fallbackGradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            setIsFoilReady(true);
        };

        // Load the cover image
        img.src = 'https://pechehisgrjqohnsegod.supabase.co/storage/v1/object/public/assets/scratch-cover.png';

        // Select the winning prize
        const winner = selectWinner();
        setWonPrize(winner);
    }, [selectWinner, scratchImage]);

    // Calculate scratched percentage
    // Calculate scratched percentage with optimization (stride)
    const calculateScratchedPercent = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return 0;

        const ctx = canvas.getContext("2d");
        if (!ctx) return 0;

        const width = canvas.width;
        const height = canvas.height;

        // Get data
        const imageData = ctx.getImageData(0, 0, width, height);
        const pixels = imageData.data;
        let transparentPixels = 0;

        // OPTIMIZATION: Check every 10th pixel (stride = 10) for performance
        const stride = 10;
        let totalChecked = 0;

        for (let y = 0; y < height; y += stride) {
            for (let x = 0; x < width; x += stride) {
                const index = (y * width + x) * 4;
                if (pixels[index + 3] < 128) { // Alpha < 128 considered transparent
                    transparentPixels++;
                }
                totalChecked++;
            }
        }

        return (transparentPixels / totalChecked) * 100;
    }, []);

    // Scratch function
    const lastPosRef = useRef<{ x: number; y: number } | null>(null);

    const scratch = useCallback((x: number, y: number, isFirstTouch = false) => {
        const canvas = canvasRef.current;
        if (!canvas || isRevealed) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 45;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (lastPosRef.current && !isFirstTouch) {
            ctx.beginPath();
            ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
            ctx.lineTo(x, y);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(x, y, 45, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalCompositeOperation = "source-over";
        lastPosRef.current = { x, y };
    }, [isRevealed]);

    // Handle mouse/touch events
    const getEventPosition = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } | null => {
        const canvas = canvasRef.current;
        if (!canvas) return null;

        const rect = canvas.getBoundingClientRect();

        if ("touches" in e) {
            const touch = e.touches[0];
            return {
                x: touch.clientX - rect.left,
                y: touch.clientY - rect.top,
            };
        } else {
            return {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            };
        }
    };

    const lastCheckRef = useRef<number>(0);

    const handleStart = async (e: React.MouseEvent | React.TouchEvent) => {
        if (isRevealed) return;

        // Get position immediately
        const pos = getEventPosition(e);

        // Handle interaction check
        if (!isUnlocked && onInteract) {
            // Pause event defaults to allow async check? 
            // Actually we need to prevent default to stop scrolling
            e.preventDefault();

            const allowed = await onInteract();
            if (allowed) {
                setIsUnlocked(true);
                // FIX LAZY START: Continue to scratch immediately if position is known
                if (pos) {
                    setIsScratching(true);
                    lastPosRef.current = null;
                    scratch(pos.x, pos.y, true);
                }
            }
            return;
        }

        e.preventDefault();
        setIsScratching(true);
        lastPosRef.current = null;
        if (pos) {
            scratch(pos.x, pos.y, true);
        }
    };

    const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isScratching || isRevealed) return;
        e.preventDefault();
        const pos = getEventPosition(e);
        if (pos) {
            scratch(pos.x, pos.y, false);

            // AUTO-WIN DETECTOR: Throttled check (max 4 times per second)
            const now = Date.now();
            if (now - lastCheckRef.current > 250) { // 250ms debounce
                lastCheckRef.current = now;
                const percent = calculateScratchedPercent();
                // Set threshold to 50% for "Auto-Win"
                if (percent > 50) {
                    setScratchedPercent(percent); // Sync state
                    revealCard();
                }
            }
        }
    };

    const handleEnd = () => {
        if (!isScratching || isRevealed) return;
        setIsScratching(false);
        lastPosRef.current = null;

        const percent = calculateScratchedPercent();
        setScratchedPercent(percent);

        if (percent >= REVEAL_THRESHOLD) {
            revealCard();
        }
    };

    const revealCard = useCallback(() => {
        if (isRevealed) return;
        setIsRevealed(true);

        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        if (wonPrize && !wonPrize.isNoWin && !wonPrize.isBuffer) {
            if (confettiRef.current) {
                confettiRef.current({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: [primaryColor, secondaryColor, accentColor || "#ffd700"],
                });
            }
        }

        setTimeout(() => {
            if (wonPrize) {
                onWin(wonPrize);
            }
        }, 1000);
    }, [isRevealed, wonPrize, primaryColor, secondaryColor, accentColor, onWin]);

    const isLoss = wonPrize?.isNoWin || wonPrize?.isBuffer;

    return (
        <div className="relative flex flex-col items-center justify-center">
            {/* Confetti Canvas */}
            <ReactCanvasConfetti
                onInit={onInitConfetti}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                    zIndex: 100,
                }}
            />

            {/* === PREMIUM TICKET CONTAINER === */}
            <div
                className="relative"
                style={{
                    // Outer glow
                    filter: 'drop-shadow(0 0 40px rgba(255, 215, 0, 0.25))',
                }}
            >
                {/* Gold Border Frame */}
                <div
                    className="p-1 rounded-2xl"
                    style={{
                        background: `linear-gradient(145deg, 
                            #ffd700, 
                            #b8860b, 
                            #ffd700, 
                            #daa520,
                            #ffd700
                        )`,
                        boxShadow: `
                            0 15px 50px rgba(0,0,0,0.5),
                            0 5px 20px rgba(0,0,0,0.3),
                            inset 0 1px 2px rgba(255,255,255,0.5)
                        `,
                    }}
                >
                    {/* Inner Card */}
                    <div
                        ref={containerRef}
                        className="relative w-[300px] h-[400px] sm:w-[340px] sm:h-[450px] rounded-xl overflow-hidden select-none"
                        style={{
                            background: '#1a1a2e',
                        }}
                    >
                        {/* === PRIZE LAYER (Bottom) === */}
                        <div
                            className="absolute inset-0 flex flex-col items-center justify-center p-6"
                            style={{
                                background: `
                                    radial-gradient(
                                        ellipse 120% 80% at 50% 40%,
                                        rgba(255, 215, 0, 0.15) 0%,
                                        transparent 60%
                                    ),
                                    linear-gradient(180deg, 
                                        #1a1a2e 0%, 
                                        #16213e 50%, 
                                        #0f0f23 100%
                                    )
                                `,
                            }}
                        >
                            {/* Decorative pattern */}
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage: `
                                        repeating-linear-gradient(
                                            45deg,
                                            transparent,
                                            transparent 10px,
                                            rgba(255,215,0,0.1) 10px,
                                            rgba(255,215,0,0.1) 20px
                                        )
                                    `,
                                }}
                            />

                            <div
                                className="relative z-10 text-center transition-opacity duration-300"
                                style={{ opacity: isFoilReady ? 1 : 0 }}
                            >
                                <div
                                    className="text-7xl sm:text-8xl mb-6"
                                    style={{
                                        filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.6))",
                                        animation: isRevealed ? "bounce 0.6s ease-out" : "none"
                                    }}
                                >
                                    {isLoss ? "😢" : "🎁"}
                                </div>
                                <p
                                    className="text-2xl sm:text-3xl font-black px-4 leading-tight"
                                    style={{
                                        color: isLoss ? "#9ca3af" : "#ffd700",
                                        textShadow: isLoss
                                            ? "0 2px 8px rgba(0,0,0,0.5)"
                                            : `0 0 20px rgba(255, 215, 0, 0.5), 0 2px 10px rgba(0,0,0,0.5)`,
                                    }}
                                >
                                    {wonPrize?.name || t("play_scratch_shimmer")}
                                </p>
                                {!isLoss && (
                                    <p className="text-white/80 mt-4 text-lg font-semibold">
                                        {t("play_congrats")}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* === SCRATCH CANVAS (Top - Foil Layer) === */}
                        <canvas
                            ref={canvasRef}
                            className="absolute inset-0 cursor-pointer touch-none z-20"
                            onMouseDown={handleStart}
                            onMouseMove={handleMove}
                            onMouseUp={handleEnd}
                            onMouseLeave={handleEnd}
                            onTouchStart={handleStart}
                            onTouchMove={handleMove}
                            onTouchEnd={handleEnd}
                        />

                        {/* === SHIMMER ANIMATION OVERLAY === */}
                        {!isRevealed && (
                            <div
                                className="absolute inset-0 z-30 pointer-events-none overflow-hidden"
                                style={{ opacity: 0.6 }}
                            >
                                <div
                                    className="absolute w-[200%] h-full"
                                    style={{
                                        background: `linear-gradient(
                                            105deg,
                                            transparent 20%,
                                            rgba(255,255,255,0.4) 45%,
                                            rgba(255,255,255,0.6) 50%,
                                            rgba(255,255,255,0.4) 55%,
                                            transparent 80%
                                        )`,
                                        animation: 'shimmer 3s ease-in-out infinite',
                                    }}
                                />
                            </div>
                        )}

                        {/* Progress indicator */}
                        {!isRevealed && scratchedPercent > 0 && (
                            <div
                                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold text-white shadow-lg"
                                style={{ border: '1px solid rgba(255,215,0,0.3)' }}
                            >
                                {Math.round(scratchedPercent)}% {t("play_scratch_revealed")}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Instructions */}
            <p className="mt-6 text-slate-300 text-sm text-center max-w-xs">
                {isRevealed
                    ? isLoss
                        ? t("play_scratch_lose_desc")
                        : t("play_scratch_won_desc")
                    : t("play_scratch_silver_foil")}
            </p>

            {/* Manual reveal button */}
            {!isRevealed && (
                <button
                    onClick={revealCard}
                    className="mt-4 text-xs text-slate-500 underline hover:text-slate-300 transition-colors"
                >
                    {t("play_scratch_tap_reveal")}
                </button>
            )}

            {/* === SHIMMER KEYFRAME ANIMATION === */}
            <style jsx>{`
                @keyframes shimmer {
                    0% {
                        transform: translateX(-100%);
                    }
                    100% {
                        transform: translateX(100%);
                    }
                }
                @keyframes bounce {
                    0%, 100% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.1);
                    }
                }
            `}</style>
        </div>
    );
}
