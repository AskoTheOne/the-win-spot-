"use client";

import { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Loader2, Gift } from "lucide-react";

interface Prize {
    id: number;
    name: string;
    chance: number;
}

interface GameCanvasProps {
    prizes: Prize[];
    gameType: string;
    campaignName: string;
}

export default function GameCanvas({ prizes, gameType, campaignName }: GameCanvasProps) {
    const [isSpinning, setIsSpinning] = useState(false);
    const [showClaimDialog, setShowClaimDialog] = useState(false);
    const [wonPrize, setWonPrize] = useState<Prize | null>(null);
    const controls = useAnimation();
    const [whatsAppNumber, setWhatsAppNumber] = useState("");

    const spinWheel = async () => {
        if (isSpinning) return;
        setIsSpinning(true);

        // 1. Calculate Winner based on probability
        const random = Math.random() * 100;
        let currentSum = 0;
        let selectedPrize = prizes[prizes.length - 1]; // Default to last

        for (const prize of prizes) {
            currentSum += prize.chance;
            if (random <= currentSum) {
                selectedPrize = prize;
                break;
            }
        }

        // 2. Calculate rotation
        // 360 degrees / number of prizes
        // We need to land on the specific segment. 
        // For simplicity in this demo, we'll just spin a lot and pretend to land correctly 
        // or calculate the exact angle if we had the segments visual mapped perfectly.
        // Let's do a simple random spin plus some extra rotations for effect, 
        // ignoring exact visual mapping for this MVP iteration unless we map segments strictly.

        // BETTER APPROACH for Visuals: 
        // Assume equal sized visual segments for now, OR just spin 5 times + random angle.
        const spinAngle = 360 * 5 + Math.floor(Math.random() * 360);

        await controls.start({
            rotate: spinAngle,
            transition: { duration: 4, ease: "circOut" }
        });

        setWonPrize(selectedPrize);
        setTimeout(() => {
            setShowClaimDialog(true);
            setIsSpinning(false);
        }, 500);
    };

    const handleClaim = () => {
        alert(`Claim request sent for ${whatsAppNumber}!`);
        setShowClaimDialog(false);
    };

    const isSpinToWin = gameType === "spin_wheel";

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 px-4 text-center relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-slate-950 to-slate-950 pointer-events-none" />

            <div className="z-10 w-full max-w-md space-y-8">
                <div>
                    <h1 className="text-3xl font-extrabold text-white mb-2">{campaignName}</h1>
                    <p className="text-slate-400">
                        {isSpinToWin ? "Spin the wheel to win amazing prizes!" : "Scratch the card to reveal your prize!"}
                    </p>
                </div>

                <div className="relative py-8 flex justify-center items-center h-[350px]">
                    {isSpinToWin ? (
                        <div className="relative">
                            {/* Wheel Indicator */}
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[15px] border-l-transparent border-t-[30px] border-t-yellow-400 border-r-[15px] border-r-transparent drop-shadow-lg" />

                            {/* The Wheel */}
                            <motion.div
                                animate={controls}
                                className="w-[300px] h-[300px] rounded-full border-8 border-slate-800 bg-slate-900 relative overflow-hidden shadow-2xl"
                                style={{
                                    background: `conic-gradient(
                                        #ef4444 0deg 60deg, 
                                        #eab308 60deg 120deg, 
                                        #22c55e 120deg 180deg, 
                                        #3b82f6 180deg 240deg, 
                                        #a855f7 240deg 300deg, 
                                        #ec4899 300deg 360deg
                                    )`
                                }}
                            >
                                <div className="absolute inset-0 rounded-full border-4 border-white/20" />
                            </motion.div>

                            {/* Center Hub */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-xl flex items-center justify-center z-10 border-4 border-slate-200">
                                <span className="font-bold text-slate-900 text-xs">WIN</span>
                            </div>
                        </div>
                    ) : (
                        <div className="w-full h-64 bg-slate-800 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-600">
                            <p className="text-slate-500">Scratch Card Feature Coming Soon</p>
                        </div>
                    )}
                </div>

                <Button
                    size="lg"
                    className="w-full text-xl font-bold h-16 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-slate-900 shadow-lg transform transition active:scale-95"
                    onClick={spinWheel}
                    disabled={isSpinning || !isSpinToWin}
                >
                    {isSpinning ? (
                        <span className="flex items-center gap-2">
                            <Loader2 className="animate-spin w-6 h-6" /> Spinning...
                        </span>
                    ) : (
                        "SPIN NOW"
                    )}
                </Button>
            </div>

            {/* Winner Dialog */}
            <Dialog open={showClaimDialog} onOpenChange={setShowClaimDialog}>
                <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-white">
                    <DialogHeader className="items-center text-center space-y-4">
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-2">
                            <Gift className="w-10 h-10 text-green-400" />
                        </div>
                        <DialogTitle className="text-3xl font-extrabold text-white">Mabrouk!</DialogTitle>
                        <DialogDescription className="text-slate-300 text-lg">
                            You won <span className="text-yellow-400 font-bold">{wonPrize?.name}</span>
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-400">WhatsApp Number to Claim</label>
                            <Input
                                placeholder="+1 234 567 890"
                                className="bg-slate-950 border-slate-700 text-white h-12"
                                value={whatsAppNumber}
                                onChange={(e) => setWhatsAppNumber(e.target.value)}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            className="w-full bg-green-600 hover:bg-green-700 text-white text-lg h-12"
                            onClick={handleClaim}
                        >
                            Claim Prize
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
