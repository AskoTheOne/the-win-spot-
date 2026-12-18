"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AlertCircle, Gift } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface RequirementsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (info: { phone: string; consent: boolean }) => void;
    primaryColor: string;
}

// Moroccan phone validation patterns
const MOROCCAN_PHONE_PATTERNS = [
    /^0[5-7]\d{8}$/,           // 06xxxxxxxx, 07xxxxxxxx, 05xxxxxxxx
    /^\+212[5-7]\d{8}$/,       // +2126xxxxxxxx, +2127xxxxxxxx, +2125xxxxxxxx
    /^212[5-7]\d{8}$/,         // 2126xxxxxxxx (without +)
];

function validateMoroccanPhone(phone: string): boolean {
    const cleaned = phone.replace(/\s+/g, "").replace(/-/g, "");
    return MOROCCAN_PHONE_PATTERNS.some((pattern) => pattern.test(cleaned));
}

export default function RequirementsModal({
    isOpen,
    onClose,
    onSubmit,
    primaryColor,
}: RequirementsModalProps) {
    const { t } = useLanguage();
    const [phone, setPhone] = useState("");
    const [consent, setConsent] = useState(false);

    // Derived state
    const isPhoneValid = validateMoroccanPhone(phone);
    const canSubmit = isPhoneValid && consent;

    const handleSubmit = () => {
        if (canSubmit) {
            onSubmit({ phone, consent });
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-white">
                <DialogHeader className="items-center text-center space-y-4">
                    <div
                        className="w-20 h-20 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${primaryColor}30` }}
                    >
                        <Gift className="w-10 h-10" style={{ color: primaryColor }} />
                    </div>
                    <DialogTitle className="text-2xl font-bold text-white">
                        {t("play_req_title")}
                    </DialogTitle>
                    <DialogDescription className="text-slate-300">
                        {t("play_req_desc")}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-5 py-4">
                    {/* Phone Input */}
                    <div className="space-y-2">
                        <Label htmlFor="req-phone" className="text-slate-300">
                            {t("play_req_whatsapp")}
                        </Label>
                        <Input
                            id="req-phone"
                            type="tel"
                            placeholder={t("play_req_phone_placeholder")}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className={`bg-slate-950 border-slate-700 text-white h-12 text-lg ${phone && !isPhoneValid ? "border-red-500" : ""
                                }`}
                        />
                        {phone && !isPhoneValid && (
                            <p className="text-red-400 text-sm flex items-center gap-1">
                                <AlertCircle className="w-4 h-4" />
                                {t("play_req_invalid_phone")}
                            </p>
                        )}
                    </div>

                    {/* Consent Checkbox */}
                    <div className="flex items-start gap-3">
                        <Checkbox
                            id="req-consent"
                            checked={consent}
                            onCheckedChange={(checked) => setConsent(checked === true)}
                            className="mt-1 border-slate-600 data-[state=checked]:bg-purple-600"
                            style={{
                                backgroundColor: consent ? primaryColor : undefined,
                                borderColor: consent ? primaryColor : undefined
                            }}
                        />
                        <Label htmlFor="req-consent" className="text-sm text-slate-400 cursor-pointer">
                            {t("play_req_consent")}
                        </Label>
                    </div>

                    {/* Submit Button */}
                    <Button
                        onClick={handleSubmit}
                        disabled={!canSubmit}
                        className="w-full h-12 text-white font-bold text-lg disabled:opacity-50 transition-all hover:scale-[1.02] active:scale-[0.98]"
                        style={{ backgroundColor: canSubmit ? primaryColor : undefined }}
                    >
                        {t("play_req_submit_btn")}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
