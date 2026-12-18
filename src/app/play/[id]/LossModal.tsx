"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Frown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LossModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSpinAgain?: () => void;
    canSpinAgain?: boolean;
    primaryColor: string;
}

export default function LossModal({
    isOpen,
    onClose,
    onSpinAgain,
    canSpinAgain = false,
    primaryColor,
}: LossModalProps) {
    const { t } = useLanguage();

    const handleSpinAgain = () => {
        onClose();
        if (onSpinAgain) {
            setTimeout(() => onSpinAgain(), 300);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent
                className="max-w-sm mx-auto bg-gradient-to-b from-gray-900 to-gray-950 border-gray-700 text-white [&>button]:hidden"
                style={{
                    boxShadow: `0 0 60px rgba(0, 0, 0, 0.5)`,
                }}
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader className="text-center space-y-4 pt-4">
                    {/* Sad Icon */}
                    <div className="mx-auto w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center mb-2">
                        <Frown className="w-12 h-12 text-gray-400" strokeWidth={1.5} />
                    </div>

                    <DialogTitle className="text-2xl font-bold text-white">
                        {t("play_so_close")}
                    </DialogTitle>

                    <DialogDescription className="text-gray-400 text-base">
                        {t("play_didnt_win")}
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-3 mt-6 pb-4">
                    {/* Spin Again removed - One spin policy */}

                    <Button
                        onClick={onClose}
                        className="w-full py-6 text-lg font-semibold bg-gray-800 hover:bg-gray-700 text-white border border-gray-700"
                    >
                        {t("play_btn_continue")}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
