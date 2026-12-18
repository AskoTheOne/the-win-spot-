"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function PlayError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const { t } = useLanguage();

    useEffect(() => {
        console.error(t("play_error_desc"), error);
    }, [error, t]);

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center p-6">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
                <span className="text-4xl">😔</span>
            </div>

            <h1 className="text-3xl font-bold text-white mb-3">
                {t("play_error_title")}
            </h1>
            <p className="text-slate-400 mb-8 max-w-md">
                {t("something_went_wrong")}
            </p>

            <button
                onClick={reset}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all active:scale-95"
            >
                {t("play_error_retry")}
            </button>
        </div>
    );
}