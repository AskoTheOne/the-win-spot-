"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings2, Gift, Plus, Trash2, AlertCircle } from "lucide-react";
import type { Prize } from "@/types";
import { useLanguage } from "@/context/LanguageContext";

interface PrizeManagerProps {
    prizes: Prize[];
    onChange: (prizes: Prize[]) => void;
    onSegmentCountChange?: (count: number) => void;
    initialSegmentCount?: number;
    gamificationType?: "spin_wheel" | "scratch";
}

const WHEEL_SLICE_OPTIONS = [4, 6, 8, 10, 12] as const;
const DEFAULT_PRIZE_NAMES = [
    "Free Coffee",
    "10% Discount",
    "Free Dessert",
    "VIP Coupon",
    "Free Upgrade",
    "20% Off",
    "Gift Card",
    "Bonus Points",
    "Special Offer",
    "Lucky Prize",
    "Free Drink",
];

interface PrizeRow {
    name: string;
    percentage: string;
}

export default function PrizeManager({
    prizes,
    onChange,
    onSegmentCountChange,
    initialSegmentCount,
    gamificationType = "spin_wheel"
}: PrizeManagerProps) {
    const { t } = useLanguage();
    const isScratch = gamificationType === "scratch";

    const [wheelSlices, setWheelSlices] = useState<number>(initialSegmentCount || 8);
    const [rows, setRows] = useState<PrizeRow[]>([
        { name: "Free Coffee", percentage: "40" },
        { name: "10% Discount", percentage: "40" },
    ]);

    // Track previous output to avoid infinite onChange loops
    const prevOutputRef = useRef<string>("");

    // Initialize from existing prizes on mount
    useEffect(() => {
        if (prizes.length > 0) {
            const winningPrizes = prizes.filter(p => !p.isBuffer && !p.isNoWin);
            if (winningPrizes.length > 0) {
                setRows(winningPrizes.map(p => ({
                    name: p.name,
                    percentage: (p.percentage ?? 0).toString(),
                })));
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Only on mount

    // Derived values
    const parsedPercentages = rows.map(r => {
        const num = parseFloat(r.percentage);
        return isNaN(num) ? 0 : Math.max(0, num);
    });
    const totalPrizePercent = parseFloat(parsedPercentages.reduce((a, b) => a + b, 0).toFixed(1));
    const tryAgainPercent = parseFloat(Math.max(0, 100 - totalPrizePercent).toFixed(1));
    const isOver = totalPrizePercent > 99;

    const maxPrizes = isScratch ? 10 : wheelSlices - 1;

    // Build final prizes array
    const buildPrizes = useCallback((): Prize[] => {
        const newPrizes: Prize[] = rows.map((row, i) => ({
            id: i + 1,
            name: row.name || DEFAULT_PRIZE_NAMES[i] || `${t("prize_mgr_prize_number")} ${i + 1}`,
            percentage: parsedPercentages[i],
        }));

        newPrizes.push({
            id: rows.length + 1,
            name: t("prize_try_again"),
            percentage: tryAgainPercent,
            isBuffer: true,
        });

        return newPrizes;
    }, [rows, parsedPercentages, tryAgainPercent, t]);

    // Push to parent ONLY when the output actually changes (breaks the loop)
    useEffect(() => {
        const output = buildPrizes();
        const serialized = JSON.stringify(output);

        if (serialized !== prevOutputRef.current) {
            prevOutputRef.current = serialized;
            onChange(output);
        }
    }, [buildPrizes, onChange]);

    // === HANDLERS ===

    const updateRow = (index: number, field: keyof PrizeRow, value: string) => {
        setRows(prev => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: value };
            return updated;
        });
    };

    const addPrize = () => {
        if (rows.length >= maxPrizes) return;
        const nextName = DEFAULT_PRIZE_NAMES[rows.length] || `${t("prize_mgr_prize_number")} ${rows.length + 1}`;
        setRows(prev => [...prev, { name: nextName, percentage: "10" }]);
    };

    const removePrize = (index: number) => {
        if (rows.length <= 1) return;
        setRows(prev => prev.filter((_, i) => i !== index));
    };

    const handleWheelSlicesChange = (slices: number) => {
        setWheelSlices(slices);
        onSegmentCountChange?.(slices);
        const newMax = slices - 1;
        if (rows.length > newMax) {
            setRows(prev => prev.slice(0, newMax));
        }
    };

    const handlePercentageInput = (index: number, raw: string) => {
        const cleaned = raw.replace(/[^0-9.]/g, "");
        const parts = cleaned.split(".");
        const sanitized = parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned;
        updateRow(index, "percentage", sanitized);
    };

    return (
        <Card className="bg-card border-border shadow-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                    <Gift className="w-5 h-5 text-purple-500" />
                    {t("create_prizes_title")} ({isScratch ? t("game_scratch_title") : t("game_spin_title")})
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                    {t("prize_mgr_desc")}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">

                {/* Wheel Slices — only for spin wheel */}
                {!isScratch && (
                    <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                            <Settings2 className="w-4 h-4 text-blue-500" />
                            {t("prize_mgr_game_config")}
                        </div>
                        <div className="space-y-2">
                            <Label className="text-muted-foreground">{t("prize_mgr_wheel_slices")}</Label>
                            <Select
                                value={wheelSlices.toString()}
                                onValueChange={(v) => handleWheelSlicesChange(parseInt(v))}
                            >
                                <SelectTrigger className="bg-background border-input">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {WHEEL_SLICE_OPTIONS.map((num) => (
                                        <SelectItem key={num} value={num.toString()}>
                                            {num} {t("prize_mgr_slices")}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                )}

                {/* Prize Rows */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-foreground">{t("prize_mgr_prizes_label")}</h3>
                        <span className="text-xs text-muted-foreground">
                            {rows.length}/{maxPrizes} {t("prize_mgr_prizes_count")}
                        </span>
                    </div>

                    <div className="space-y-2">
                        {rows.map((row, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-12 gap-3 items-center p-3 rounded-lg bg-green-500/5 border border-green-500/20"
                            >
                                <div className="col-span-6 sm:col-span-7">
                                    <Input
                                        placeholder={`${t("prize_mgr_prize_number")} ${index + 1}`}
                                        value={row.name}
                                        onChange={(e) => updateRow(index, "name", e.target.value)}
                                        className="bg-background border-input text-foreground"
                                    />
                                </div>

                                <div className="col-span-4 sm:col-span-3">
                                    <div className="relative">
                                        <Input
                                            type="text"
                                            inputMode="decimal"
                                            placeholder="0"
                                            value={row.percentage}
                                            onChange={(e) => handlePercentageInput(index, e.target.value)}
                                            className={`bg-background border-input text-foreground text-center pe-8 font-semibold ${
                                                parsedPercentages[index] === 0 ? "text-red-500" : "text-green-600"
                                            }`}
                                        />
                                        <span className="absolute end-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                                            %
                                        </span>
                                    </div>
                                </div>

                                <div className="col-span-2 sm:col-span-2 flex justify-center">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removePrize(index)}
                                        disabled={rows.length <= 1}
                                        className="h-9 w-9 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 disabled:opacity-30"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}

                        {/* Try Again Row — auto-calculated, read-only */}
                        <div className="grid grid-cols-12 gap-3 items-center p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                            <div className="col-span-6 sm:col-span-7">
                                <Input
                                    value={t("prize_try_again")}
                                    disabled
                                    className="bg-muted/50 border-input text-muted-foreground cursor-not-allowed"
                                />
                            </div>
                            <div className="col-span-4 sm:col-span-3">
                                <div className={`text-lg font-semibold text-center px-3 py-2 rounded-lg ${
                                    tryAgainPercent <= 0
                                        ? "bg-red-500/10 text-red-500"
                                        : "bg-yellow-500/10 text-yellow-600"
                                }}`}>
                                    {tryAgainPercent}%
                                </div>
                            </div>
                            <div className="col-span-2 sm:col-span-2" />
                        </div>
                    </div>

                    {/* Add Prize Button */}
                    <Button
                        type="button"
                        variant="outline"
                        onClick={addPrize}
                        disabled={rows.length >= maxPrizes}
                        className="w-full border-dashed border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                    >
                        <Plus className="w-4 h-4 me-2" />
                        {t("add_prize")} ({rows.length}/{maxPrizes})
                    </Button>
                </div>

                {/* Validation Warning */}
                {isOver && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-500">
                        <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>
                            {t("total_weight")} <strong>{totalPrizePercent}%</strong> — {t("prize_mgr_total_warning")}
                        </span>
                    </div>
                )}

                {/* Summary Bar */}
                <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{t("total_weight")}:</span>
                        <span className={`font-bold ${isOver ? "text-red-500" : "text-green-500"}`}>
                            {isOver ? totalPrizePercent : 100}%
                        </span>
                    </div>
                    <div className="mt-2 w-full h-3 bg-muted rounded-full overflow-hidden flex">
                        {parsedPercentages.map((pct, i) => (
                            <div
                                key={i}
                                className="h-full transition-all duration-300"
                                style={{
                                    width: `${Math.min(pct, 100)}%`,
                                    backgroundColor: `hsl(${140 + i * 30}, 60%, ${45 + i * 5}%)`,
                                }}
                            />
                        ))}
                        {tryAgainPercent > 0 && (
                            <div
                                className="h-full bg-yellow-500 transition-all duration-300"
                                style={{ width: `${tryAgainPercent}%` }}
                            />
                        )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mt-2">
                        {rows.map((row, i) => (
                            <span key={i} className="flex items-center gap-1">
                                <div
                                    className="w-2 h-2 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: `hsl(${140 + i * 30}, 60%, ${45 + i * 5}%)` }}
                                />
                                {row.name || `${t("prize_mgr_prize_number")} ${i + 1}`}: {parsedPercentages[i]}%
                            </span>
                        ))}
                        <span className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-yellow-500 flex-shrink-0" />
                            {t("prize_try_again")}: {tryAgainPercent}%
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}