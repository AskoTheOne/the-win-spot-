"use client";

import { useRef, useState, useCallback, useImperativeHandle, forwardRef } from "react";
import { motion, useAnimation } from "framer-motion";
import ReactCanvasConfetti from "react-canvas-confetti";
import { Gift, Frown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Segment interface for wheel display
export interface Segment {
    id: number;
    name: string;
    percentage?: number;
    type: 'win' | 'lose';
    color: string;
    isBuffer?: boolean;
}

interface SpinWheelProps {
    segments: Segment[];
    primaryColor: string;
    secondaryColor: string;
    accentColor?: string;
    onWin: (segment: Segment) => void;
    onInteract?: () => Promise<boolean>;
    locked?: boolean; // Disable spin when true
    /**
     * Server-side result fetcher. When provided, this is called instead of
     * the client-side selectWinner(). Must return the index of the segment
     * to land on, or null if the fetch failed (falls back to client-side).
     */
    onDetermineResult?: () => Promise<number | null>;
}

export interface SpinWheelRef {
    spin: () => void;
}

const LED_COUNT = 16;

const SpinWheel = forwardRef<SpinWheelRef, SpinWheelProps>(
    ({ segments, primaryColor, secondaryColor, accentColor, onWin, onInteract, locked = false, onDetermineResult }, ref) => {
        const { t } = useLanguage();
        const [isSpinning, setIsSpinning] = useState(false);
        const [isZoomed, setIsZoomed] = useState(false);
        const controls = useAnimation();
        const wheelRef = useRef<HTMLDivElement>(null);
        const confettiRef = useRef<((options?: object) => void) | null>(null);

        const onInitConfetti = ({ confetti }: { confetti: (options?: object) => void }) => {
            confettiRef.current = confetti;
        };

        const totalWeight = segments.reduce((sum, s) => sum + (s.percentage || 1), 0);
        const segmentAngle = 360 / segments.length;

        // Client-side fallback (only used if server determination fails)
        const selectWinnerFallback = useCallback((): number => {
            const random = Math.random() * totalWeight;
            let cumulative = 0;
            for (let i = 0; i < segments.length; i++) {
                cumulative += segments[i].percentage || 1;
                if (random <= cumulative) return i;
            }
            return segments.length - 1;
        }, [segments, totalWeight]);

        const calculateTargetAngle = (segmentIndex: number): number => {
            const segmentCenter = segmentAngle * segmentIndex + segmentAngle / 2;
            const baseRotation = 360 - segmentCenter;
            const fullSpins = 360 * (5 + Math.floor(Math.random() * 3));
            return fullSpins + baseRotation;
        };

        const handleSpin = async () => {
            if (isSpinning || locked || !confettiRef.current) return;

            // Interact check (e.g. social gate)
            if (onInteract) {
                const canSpin = await onInteract();
                if (!canSpin) return;
            }

            setIsSpinning(true);

            // Trigger cinematic zoom-in after a microtask so CSS transition fires
            requestAnimationFrame(() => {
                setIsZoomed(true);
            });

            // Determine winner: server-side if available, client fallback otherwise
            let winnerIndex: number;

            if (onDetermineResult) {
                try {
                    const serverIndex = await onDetermineResult();
                    if (serverIndex !== null && serverIndex >= 0 && serverIndex < segments.length) {
                        winnerIndex = serverIndex;
                    } else {
                        winnerIndex = selectWinnerFallback();
                    }
                } catch {
                    winnerIndex = selectWinnerFallback();
                }
            } else {
                winnerIndex = selectWinnerFallback();
            }

            const winner = segments[winnerIndex];
            const targetAngle = calculateTargetAngle(winnerIndex);

            // Spin the wheel with smooth deceleration
            await controls.start({
                rotate: targetAngle,
                transition: { duration: 4, ease: [0.15, 0.85, 0.25, 1] },
            });

            // Fire confetti for winners (while still zoomed)
            if (winner.type === 'win' && confettiRef.current) {
                confettiRef.current({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: [primaryColor, secondaryColor, accentColor || "#ffd700"],
                });
            }

            // Reverse the cinematic zoom before showing result
            setIsZoomed(false);

            // Wait for zoom-out animation to complete (500ms transition + small buffer)
            await new Promise(resolve => setTimeout(resolve, 600));

            onWin(winner);
            setIsSpinning(false);
        };

        useImperativeHandle(ref, () => ({ spin: handleSpin }));

        // Generate conic gradient with alternating colors
        const generateWheelGradient = () => {
            const segs = segments.map((_, index) => {
                const color = index % 2 === 0 ? primaryColor : secondaryColor;
                const startAngle = segmentAngle * index;
                const endAngle = segmentAngle * (index + 1);
                return `${color} ${startAngle}deg ${endAngle}deg`;
            });
            return `conic-gradient(from 0deg, ${segs.join(", ")})`;
        };

        const wheelSize = 'min(85vw, 55dvh, 400px)';

        return (
            <div className="relative flex flex-col items-center justify-center" style={{ overflow: 'visible', padding: '20px 16px 8px' }}>
                {/* Confetti */}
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

                {/* === CINEMATIC ZOOM WRAPPER === */}
                <div
                    style={{
                        transition: isZoomed
                            ? 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                            : 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                        transform: isZoomed
                            ? 'translateY(30vh) scale(2.5)'
                            : 'translateY(0) scale(1)',
                        transformOrigin: 'center center',
                        willChange: isSpinning ? 'transform' : 'auto',
                    }}
                >
                    {/* Wheel Assembly Container */}
                    <div
                        className="relative mx-auto"
                        style={{
                            width: wheelSize,
                            height: wheelSize,
                        }}
                    >
                        {/* === GOLDEN RIM CONTAINER === */}
                        <div
                            className="absolute rounded-full"
                            style={{
                                inset: '-24px',
                                background: `conic-gradient(from 0deg, 
                                    #f9f3d5, #d4af37, #b8860b, #d4af37, 
                                    #f9f3d5, #d4af37, #b8860b, #d4af37,
                                    #f9f3d5, #d4af37, #b8860b, #d4af37
                                )`,
                                boxShadow: `
                                    0 0 30px 10px rgba(245, 200, 66, 0.35),
                                    0 0 60px rgba(255, 215, 0, 0.3),
                                    inset 0 0 30px rgba(0,0,0,0.5),
                                    inset 0 4px 8px rgba(255,255,255,0.3)
                                `,
                                border: '4px solid #b8860b',
                            }}
                        />

                        {/* === LED LIGHTS (Staggered Blink During Spin) === */}
                        {Array.from({ length: LED_COUNT }).map((_, i) => {
                            const angle = (360 / LED_COUNT) * i - 90;
                            const radius = 58;
                            const x = 50 + Math.cos((angle * Math.PI) / 180) * radius;
                            const y = 50 + Math.sin((angle * Math.PI) / 180) * radius;

                            return (
                                <div
                                    key={i}
                                    className="absolute rounded-full z-30"
                                    style={{
                                        width: '16px',
                                        height: '16px',
                                        top: `${y}%`,
                                        left: `${x}%`,
                                        transform: 'translate(-50%, -50%)',
                                        background: 'radial-gradient(circle at 35% 35%, #fffef0, #fef08a, #facc15)',
                                        boxShadow: `
                                            0 0 12px #facc15,
                                            0 0 24px rgba(250, 204, 21, 0.6),
                                            inset 0 -3px 6px rgba(0,0,0,0.2)
                                        `,
                                        animation: isSpinning
                                            ? `ledBlink 0.8s ease-in-out infinite`
                                            : `ledIdle 2s ease-in-out infinite`,
                                        animationDelay: isSpinning
                                            ? `${i * 0.1}s`
                                            : `${i * 0.125}s`,
                                    }}
                                />
                            );
                        })}

                        {/* Metallic Inner Rim */}
                        <div
                            className="absolute rounded-full"
                            style={{
                                inset: '-10px',
                                background: 'linear-gradient(180deg, #555 0%, #222 50%, #444 100%)',
                                boxShadow: `
                                    inset 0 2px 6px rgba(255,255,255,0.6),
                                    inset 0 -2px 6px rgba(0,0,0,0.4)
                                `,
                            }}
                        />

                        {/* Dark Inner Ring */}
                        <div
                            className="absolute rounded-full"
                            style={{
                                inset: '-6px',
                                background: '#1a1a1a',
                                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)',
                            }}
                        />

                        {/* === THE SPINNING WHEEL === */}
                        <motion.div
                            ref={wheelRef}
                            animate={controls}
                            className="absolute inset-0 rounded-full overflow-hidden"
                            style={{
                                background: generateWheelGradient(),
                                boxShadow: `inset 0 0 40px rgba(0,0,0,0.5)`,
                            }}
                        >
                            {/* Segment Dividers Removed per user request - relying on conic-gradient for boundaries */}

                            {/* Glossy Overlay */}
                            <div
                                className="absolute inset-0 rounded-full pointer-events-none"
                                style={{
                                    background: `
                                        radial-gradient(ellipse 80% 40% at 50% 0%, rgba(255,255,255,0.35) 0%, transparent 50%),
                                        radial-gradient(ellipse 60% 30% at 50% 100%, rgba(0,0,0,0.4) 0%, transparent 50%)
                                    `,
                                }}
                            />

                            {/* Segment Icons */}
                            {segments.map((segment, index) => {
                                const midAngleDegrees = segmentAngle * index + segmentAngle / 2;
                                
                                // Map to standard trig angles (0deg North in CSS -> -90deg in Trig)
                                const trigAngle = (midAngleDegrees - 90) * (Math.PI / 180);
                                
                                // Calculate position using polar coordinates at 58% of radius.
                                // Radius is 50% of the container, so offset is 50% * 0.58 = 29%.
                                const x = 50 + 29 * Math.cos(trigAngle);
                                const y = 50 + 29 * Math.sin(trigAngle);
                                
                                const isWin = segment.type === 'win';
                                return (
                                    <div
                                        key={segment.id}
                                        className="absolute"
                                        style={{
                                            top: `${y}%`,
                                            left: `${x}%`,
                                            transform: `translate(-50%, -50%) rotate(${midAngleDegrees}deg)`,
                                        }}
                                    >
                                        <div
                                            className="flex items-center justify-center"
                                            style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.9))" }}
                                        >
                                            <Gift className="w-5 h-5 sm:w-7 sm:h-7 text-white stroke-[2.5]" />
                                        </div>
                                    </div>
                                );
                            })}
                        </motion.div>

                        {/* Pointer Arrow — positioned relative to wheel wrapper */}
                        <div
                            className="absolute left-1/2 -translate-x-1/2 z-50"
                            style={{ top: '-32px' }}
                        >
                            <div
                                style={{
                                    width: 0,
                                    height: 0,
                                    borderLeft: '16px solid transparent',
                                    borderRight: '16px solid transparent',
                                    borderTop: '40px solid #d4af37',
                                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.6))'
                                }}
                            />
                        </div>

                        {/* === CENTER CAP / HUB === */}
                        <button
                            onClick={handleSpin}
                            disabled={isSpinning || locked}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full z-40 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:filter disabled:grayscale"
                            style={{
                                width: '22%',
                                height: '22%',
                                minWidth: '60px',
                                minHeight: '60px',
                                background: `radial-gradient(circle at 35% 30%, 
                                    #ffd700 0%, 
                                    #d4af37 30%, 
                                    #b8860b 60%, 
                                    #8b6914 100%
                                )`,
                                boxShadow: isSpinning
                                    ? `inset 0 4px 10px rgba(0,0,0,0.6)`
                                    : `
                                        inset 0 -6px 15px rgba(0,0,0,0.4),
                                        inset 0 6px 15px rgba(255,255,255,0.5),
                                        0 8px 25px rgba(0,0,0,0.5),
                                        0 0 40px rgba(255, 215, 0, 0.4)
                                    `,
                                border: '4px solid rgba(255,255,255,0.4)',
                            }}
                        >
                            {isSpinning ? (
                                <svg className="animate-spin w-6 h-6 sm:w-8 sm:h-8 text-white mx-auto" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" className="opacity-75" />
                                </svg>
                            ) : (
                                <span
                                    className="text-white font-black text-sm sm:text-lg uppercase tracking-wider"
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                        fontWeight: 700,
                                        fontStyle: 'italic',
                                        textShadow: '0 2px 4px rgba(0,0,0,0.7)',
                                    }}
                                >
                                    {t("play_spin_center")}
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* === CSS ANIMATIONS === */}
                <style jsx>{`
                    @keyframes ledBlink {
                        0%, 100% { 
                            opacity: 1;
                            transform: translate(-50%, -50%) scale(1);
                            box-shadow: 
                                0 0 12px #facc15,
                                0 0 24px rgba(250, 204, 21, 0.8),
                                0 0 40px rgba(250, 204, 21, 0.4),
                                inset 0 -3px 6px rgba(0,0,0,0.2);
                        }
                        50% { 
                            opacity: 0.25;
                            transform: translate(-50%, -50%) scale(0.8);
                            box-shadow: 
                                0 0 4px #facc15,
                                0 0 8px rgba(250, 204, 21, 0.3),
                                inset 0 -2px 4px rgba(0,0,0,0.3);
                        }
                    }
                    @keyframes ledIdle {
                        0%, 100% { 
                            opacity: 1;
                            transform: translate(-50%, -50%) scale(1);
                            box-shadow: 
                                0 0 12px #facc15,
                                0 0 24px rgba(250, 204, 21, 0.6),
                                inset 0 -3px 6px rgba(0,0,0,0.2);
                        }
                        50% { 
                            opacity: 0.5;
                            transform: translate(-50%, -50%) scale(0.92);
                            box-shadow: 
                                0 0 6px #facc15,
                                0 0 12px rgba(250, 204, 21, 0.3),
                                inset 0 -2px 4px rgba(0,0,0,0.3);
                        }
                    }
                `}</style>
            </div>
        );
    }
);

SpinWheel.displayName = "SpinWheel";

export default SpinWheel;