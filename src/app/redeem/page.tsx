"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Loader2, Ticket, Gift, Clock, Building2, Phone, Megaphone } from "lucide-react";
import { verifyAndRedeemCode, getBusinessName, getRecentRedemptions, type RedemptionResult, type RecentRedemption } from "@/app/actions/redemption";
import { format } from "date-fns";

export default function RedeemPage() {
    const [code, setCode] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<RedemptionResult | null>(null);
    const [businessName, setBusinessName] = useState("Your Business");
    const [history, setHistory] = useState<RecentRedemption[]>([]);
    const [isLoadingHistory, setIsLoadingHistory] = useState(true);

    const loadHistory = useCallback(async () => {
        setIsLoadingHistory(true);
        const data = await getRecentRedemptions();
        setHistory(data);
        setIsLoadingHistory(false);
    }, []);

    // Fetch business name and history on mount
    useEffect(() => {
        getBusinessName().then(setBusinessName);
        loadHistory();
    }, [loadHistory]);

    const handleSubmit = useCallback(async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!code.trim() || isLoading) return;

        setIsLoading(true);
        setResult(null);

        try {
            const response = await verifyAndRedeemCode(code.trim());
            setResult(response);

            // Refresh history if successful
            if (response.success && response.prizeName) {
                await loadHistory();
                setCode(""); // Clear input on success
            }
        } catch (error) {
            setResult({ success: false, error: "An unexpected error occurred" });
        } finally {
            setIsLoading(false);
        }
    }, [code, isLoading]);

    const handleClear = () => {
        setCode("");
        setResult(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
            {/* Header */}
            <header className="border-b border-white/10 bg-black/30 backdrop-blur-md">
                <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <Ticket className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">Redemption Terminal</h1>
                        <p className="text-sm text-purple-300 flex items-center gap-1">
                            <Building2 className="w-3 h-3" />
                            {businessName}
                        </p>
                    </div>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-6 py-12">
                {/* Main Card */}
                <Card className="bg-slate-900/80 border-white/10 shadow-2xl shadow-purple-500/10">
                    <CardHeader className="text-center pb-2">
                        <CardTitle className="text-2xl text-white flex items-center justify-center gap-2">
                            <Gift className="w-6 h-6 text-purple-400" />
                            Verify Prize Code
                        </CardTitle>
                        <CardDescription className="text-slate-400">
                            Enter the customer's redemption code to verify and mark as redeemed.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-4">
                        {/* Input Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Input
                                    type="text"
                                    placeholder="Enter code (e.g., WIN-1234)"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                                    className="h-16 text-2xl text-center font-mono font-bold tracking-widest 
                                               bg-slate-950 border-slate-700 text-white placeholder:text-slate-500
                                               focus:border-purple-500 focus:ring-purple-500/20"
                                    maxLength={10}
                                    autoComplete="off"
                                    autoFocus
                                />
                            </div>
                            <div className="flex gap-3">
                                <Button
                                    type="submit"
                                    disabled={!code.trim() || isLoading}
                                    className="flex-1 h-14 text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 
                                               hover:from-purple-500 hover:to-pink-500 disabled:opacity-50"
                                >
                                    {isLoading ? (
                                        <span className="flex items-center gap-2">
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Verifying...
                                        </span>
                                    ) : (
                                        "Verify & Redeem"
                                    )}
                                </Button>
                                {(code || result) && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleClear}
                                        className="h-14 px-6 border-slate-700 text-slate-300 hover:bg-slate-800"
                                    >
                                        Clear
                                    </Button>
                                )}
                            </div>
                        </form>

                        {/* Result Display */}
                        {result && (
                            <div
                                className={`p-6 rounded-xl border-2 ${result.success
                                        ? "bg-green-500/10 border-green-500/50"
                                        : "bg-red-500/10 border-red-500/50"
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    {result.success ? (
                                        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                            <CheckCircle2 className="w-10 h-10 text-green-500" />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                                            <XCircle className="w-10 h-10 text-red-500" />
                                        </div>
                                    )}
                                    <div>
                                        {result.success ? (
                                            <>
                                                <p className="text-green-400 font-bold text-lg">
                                                    ✅ Redeemed Successfully!
                                                </p>
                                                <p className="text-white text-xl font-bold mt-1">
                                                    Prize: {result.prizeName}
                                                </p>
                                            </>
                                        ) : (
                                            <>
                                                <p className="text-red-400 font-bold text-lg">
                                                    ❌ Redemption Failed
                                                </p>
                                                <p className="text-red-300 mt-1">
                                                    {result.error}
                                                </p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Redemption History */}
                <Card className="mt-6 bg-slate-900/60 border-white/5">
                    <CardHeader className="pb-3 border-b border-white/5">
                        <CardTitle className="text-sm font-medium text-slate-400 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                Redemption History
                            </div>
                            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full border border-purple-500/30">
                                {history.length} Total
                            </span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 max-h-[500px] overflow-y-auto custom-scrollbar">
                        {isLoadingHistory ? (
                            <div className="flex flex-col items-center justify-center py-8 text-slate-500">
                                <Loader2 className="w-6 h-6 animate-spin mb-2" />
                                <p className="text-sm">Loading history...</p>
                            </div>
                        ) : history.length === 0 ? (
                            <div className="text-center py-8 text-slate-500 border border-dashed border-slate-800 rounded-xl">
                                <Ticket className="w-8 h-8 opacity-20 mx-auto mb-2" />
                                <p className="text-sm">No recent redemptions found.</p>
                            </div>
                        ) : (
                            <ul className="space-y-3">
                                {history.map((item) => (
                                    <li
                                        key={item.id}
                                        className="flex flex-col gap-2 py-3 px-4 rounded-xl bg-slate-950/50 border border-white/5 hover:border-white/10 transition-colors"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono font-bold text-lg text-purple-400 tracking-wider">
                                                {item.redemption_code}
                                            </span>
                                            <div className="flex flex-col items-end text-xs text-slate-500">
                                                <span className="text-slate-400">{format(new Date(item.redeemed_at), "MMM d, yyyy")}</span>
                                                <span>{format(new Date(item.redeemed_at), "h:mm a")}</span>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center justify-between mt-1 text-sm">
                                            <div className="flex items-center gap-2 text-slate-300 font-medium">
                                                <Gift className="w-4 h-4 text-pink-500" />
                                                {item.prize_won}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs">
                                                <Phone className="w-3.5 h-3.5" />
                                                {item.phone}
                                            </div>
                                        </div>

                                        {item.campaigns && (
                                            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 border-t border-white/5 pt-2">
                                                <Megaphone className="w-3 h-3" />
                                                {item.campaigns.name}
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                </Card>

                {/* Quick Help */}
                <div className="mt-8 text-center text-slate-500 text-sm">
                    <p>Codes are case-insensitive. Format: <span className="font-mono text-slate-400">WIN-XXXX</span></p>
                </div>
            </main>
        </div>
    );
}
