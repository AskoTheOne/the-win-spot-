"use client";

import { useState, useCallback, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Loader2, Gift, AlertCircle, Check, Copy, Ticket } from "lucide-react";
import { submitLead } from "@/app/actions/submit-lead";
import { useLanguage } from "@/context/LanguageContext";

interface Prize {
    id: number;
    name: string;
    isNoWin?: boolean;
}

interface WinModalProps {
    isOpen: boolean;
    onClose: () => void;
    prize: Prize | null;
    campaignId: string;
    campaignName: string;
    gameType: string;
    primaryColor: string;
    onCodeGenerated?: (code: string) => void;
    onClaimed?: () => void;
    prefilledData?: { phone: string; consent: boolean } | null;
}

function validatePhone(phone: string): boolean {
    const cleaned = phone.replace(/\s+/g, "").replace(/-/g, "");
    return cleaned.length >= 8 && cleaned.length <= 15 && /^\d+$/.test(cleaned);
}

export default function WinModal({
    isOpen,
    onClose,
    prize,
    campaignId,
    campaignName,
    gameType,
    primaryColor,
    onCodeGenerated,
    onClaimed,
    prefilledData,
}: WinModalProps) {
    const { t } = useLanguage();
    const [phone, setPhone] = useState("");
    const [countryCode, setCountryCode] = useState("+212");
    const [consent, setConsent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [redemptionCode, setRedemptionCode] = useState<string | null>(null);
    const [confirmedPrizeName, setConfirmedPrizeName] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    // Sync prefilled data when modal opens
    useEffect(() => {
        if (isOpen && prefilledData) {
            setPhone(prefilledData.phone);
            setConsent(prefilledData.consent);
        }
    }, [isOpen, prefilledData]);

    const isPhoneValid = validatePhone(phone);
    const canSubmit = isPhoneValid && consent && !isSubmitting && !isSuccess;

    const handleCopyCode = async () => {
        if (redemptionCode) {
            await navigator.clipboard.writeText(redemptionCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleSubmit = useCallback(async () => {
        if (!canSubmit || !prize) return;

        setIsSubmitting(true);
        setError(null);

        try {
            // Check localStorage for persistent duplicate prevention
            const localKey = `campaign_${campaignId}_status`;
            if (typeof window !== 'undefined' && localStorage.getItem(localKey) === 'claimed') {
                setError("You have already claimed a prize from this campaign.");
                setIsSubmitting(false);
                return;
            }

            // strip leading zero if user typed it out of habit
            const localPhone = phone.replace(/^0/, '');
            const fullPhone = `${countryCode}${localPhone}`.replace(/\s+/g, "");

            const result = await submitLead(campaignId, fullPhone, prize.name, gameType);

            if (!result.success) {
                throw new Error(result.error || "Failed to claim prize. Please try again.");
            }

            // === PERSISTENT LOCK: Save to localStorage ===
            if (typeof window !== 'undefined') {
                localStorage.setItem(localKey, 'claimed');
            }

            setRedemptionCode(result.redemptionCode!);
            // Use the SERVER-DETERMINED prize name (not the client-side one)
            setConfirmedPrizeName(result.prizeName || prize.name);
            setIsSuccess(true);

            // Notify parent of claim
            if (onClaimed) {
                onClaimed();
            }

            // Notify parent of code
            if (onCodeGenerated) {
                onCodeGenerated(result.redemptionCode!);
            }
        } catch (err: any) {
            setError(err.message || "Failed to claim prize. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }, [canSubmit, prize, phone, countryCode, campaignId, campaignName, gameType, onCodeGenerated, onClaimed]);

    const handleClose = () => {
        if (!isSubmitting) {
            if (!isSuccess) {
                setPhone("");
                setConsent(false);
                setError(null);
            }
            onClose();
        }
    };

    if (!prize) return null;

    // "Try Again" modal (no lead capture)
    if (prize.isNoWin) {
        return (
            <Dialog open={isOpen} onOpenChange={handleClose}>
                <DialogContent
                    className="sm:max-w-md bg-slate-900 border-slate-800 text-white [&>button]:hidden"
                    onInteractOutside={(e) => e.preventDefault()}
                    onEscapeKeyDown={(e) => e.preventDefault()}
                >
                    <DialogHeader className="items-center text-center space-y-4">
                        <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center">
                            <span className="text-4xl">😢</span>
                        </div>
                        <DialogTitle className="text-2xl font-bold text-white">
                            {t("play_better_luck")}
                        </DialogTitle>
                        <DialogDescription className="text-slate-300">
                            {t("play_win_try_again_desc")}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="pt-4">
                        <Button
                            onClick={handleClose}
                            className="w-full h-12"
                            style={{ backgroundColor: primaryColor }}
                        >
                            {t("play_btn_close")}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    // Success state - show Code directly on screen
    if (isSuccess && redemptionCode) {
        return (
            <Dialog open={isOpen} onOpenChange={handleClose}>
                <DialogContent
                    className="sm:max-w-md bg-slate-900 border-slate-800 text-white [&>button]:hidden"
                    onInteractOutside={(e) => e.preventDefault()}
                    onEscapeKeyDown={(e) => e.preventDefault()}
                >
                    <DialogHeader className="items-center text-center space-y-4">
                        <div
                            className="w-20 h-20 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${primaryColor}30` }}
                        >
                            <Ticket className="w-10 h-10" style={{ color: primaryColor }} />
                        </div>
                        <DialogTitle className="text-2xl font-bold text-white">
                            {t("play_congrats")}
                        </DialogTitle>
                        <DialogDescription className="text-slate-300 text-lg">
                            {t("play_win_you_won").split("{prizeName}")[0]}
                            <span className="font-bold" style={{ color: primaryColor }}>{confirmedPrizeName || prize.name}</span>
                            {t("play_win_you_won").split("{prizeName}")[1]}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="py-6">
                        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-center space-y-4">
                            <p className="text-slate-300 font-medium">{t("play_win_code_ready")}</p>

                            <div className="flex items-center justify-center space-x-2">
                                <div className="bg-black/50 border border-slate-700 px-6 py-3 rounded-lg text-2xl font-mono font-bold tracking-widest text-white shadow-inner flex-1">
                                    {redemptionCode}
                                </div>
                                <Button
                                    size="icon"
                                    variant="outline"
                                    onClick={handleCopyCode}
                                    className="h-[52px] w-[52px] border-slate-700 bg-slate-800 hover:bg-slate-700 hover:text-white shrink-0"
                                >
                                    {copied ? <Check className="h-5 w-5 text-green-400" /> : <Copy className="h-5 w-5" />}
                                </Button>
                            </div>

                            <p className="text-amber-400 text-sm font-medium mt-4">
                                {t("play_win_screenshot_warning")}
                            </p>
                        </div>
                    </div>

                    <Button
                        onClick={handleClose}
                        className="w-full h-12 text-white font-bold text-lg"
                        style={{ backgroundColor: primaryColor }}
                    >
                        {t("play_win_saved_code_btn")}
                    </Button>
                </DialogContent>
            </Dialog>
        );
    }

    // Win modal with lead capture form
    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent
                className="sm:max-w-md bg-slate-900 border-slate-800 text-white [&>button]:hidden"
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader className="items-center text-center space-y-4">
                    <div
                        className="w-20 h-20 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${primaryColor}30` }}
                    >
                        <Gift className="w-10 h-10" style={{ color: primaryColor }} />
                    </div>
                    <DialogTitle className="text-2xl font-bold text-white">
                        {t("play_mabrouk")} 🎉
                    </DialogTitle>
                    <DialogDescription className="text-slate-300 text-lg">
                        {t("play_win_you_won").split("{prizeName}")[0]}
                        <span className="font-bold" style={{ color: primaryColor }}>
                            {prize.name}
                        </span>
                        {t("play_win_you_won").split("{prizeName}")[1]}
                        <span className="text-sm border border-slate-700 bg-slate-800/80 px-4 py-2 rounded-lg mt-2 inline-block shadow-md">
                            {t("play_win_enter_phone")}
                        </span>
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-5 py-4">
                    {/* Phone Input */}
                    <div className="space-y-2">
                        <Label htmlFor="phone" className="text-slate-300">
                            {t("settings_phone")}
                        </Label>
                        <div className="flex gap-2">
                            <select
                                value={countryCode}
                                onChange={(e) => setCountryCode(e.target.value)}
                                className="bg-slate-950 border border-slate-700 text-white h-12 px-3 rounded-md text-base outline-none focus:ring-2 focus:ring-slate-400"
                            >
                                <option value="+212">🇲🇦 +212</option>
                                <option value="+33">🇫🇷 +33</option>
                                <option value="+1">🇺🇸 +1</option>
                                <option value="+44">🇬🇧 +44</option>
                                <option value="+34">🇪🇸 +34</option>
                            </select>
                            <Input
                                id="phone"
                                type="tel"
                                placeholder={t("play_win_phone_placeholder")}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className={`bg-slate-950 border-slate-700 text-white h-12 text-lg flex-1 ${phone && !isPhoneValid ? "border-red-500" : ""}`}
                            />
                        </div>
                        {phone && !isPhoneValid && (
                            <p className="text-red-400 text-sm flex items-center gap-1 mt-1">
                                <AlertCircle className="w-4 h-4" />
                                {t("play_win_invalid_phone")}
                            </p>
                        )}
                    </div>

                    {/* Consent Checkbox */}
                    <div className="flex items-start gap-3">
                        <Checkbox
                            id="consent"
                            checked={consent}
                            onCheckedChange={(checked) => setConsent(checked === true)}
                            className="mt-1 border-slate-600 data-[state=checked]:bg-purple-600"
                        />
                        <Label htmlFor="consent" className="text-sm text-slate-400 cursor-pointer">
                            {t("play_win_consent_label")}
                        </Label>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <Button
                        onClick={handleSubmit}
                        disabled={!canSubmit}
                        className="w-full h-12 text-white font-bold text-lg disabled:opacity-50"
                        style={{ backgroundColor: canSubmit ? primaryColor : undefined }}
                    >
                        {isSubmitting ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="w-5 h-5 animate-spin" />
                                {t("play_win_claiming")}
                            </span>
                        ) : (
                            t("play_win_claim_btn")
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}