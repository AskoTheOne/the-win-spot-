// src/app/register/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader2, AlertCircle, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { register } from "./actions";
import { useLanguage } from "@/context/LanguageContext";

export default function RegisterPage() {
    const { t } = useLanguage();
    const [businessName, setBusinessName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError(t("auth_validation_mismatch"));
            return;
        }

        if (password.length < 6) {
            setError(t("auth_validation_short"));
            return;
        }

        setIsLoading(true);

        const formData = new FormData();
        formData.append("businessName", businessName);
        formData.append("email", email);
        formData.append("password", password);

        try {
            const result = await register(formData);

            if (result?.error) {
                setError(result.error);
                setIsLoading(false);
            }
            // If success, the action redirects automatically
        } catch (err: any) {
            if (err.message === "NEXT_REDIRECT") {
                return;
            }
            setError(t("something_went_wrong"));
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
            </div>

            {/* Back to Home */}
            <Link
                href="/"
                className="relative z-10 mb-6 text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
            >
                <ArrowLeft className="w-4 h-4" />
                {t("auth_back_to_home")}
            </Link>

            {/* Logo */}
            <Logo className="relative z-10 mb-8 flex items-center gap-2 group text-2xl" />

            {/* Register Card */}
            <Card className="relative z-10 w-full max-w-md bg-slate-900 border-slate-800 text-white shadow-2xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">{t("auth_create_account_title")}</CardTitle>
                    <CardDescription className="text-slate-400">
                        {t("auth_get_started")}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="businessName" className="text-slate-300">{t("auth_business_name")}</Label>
                            <Input
                                id="businessName"
                                type="text"
                                placeholder={t("auth_business_placeholder")}
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                                required
                                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:ring-purple-500 focus:border-purple-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-300">{t("auth_email")}</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder={t("auth_placeholder_email")}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:ring-purple-500 focus:border-purple-500"
                            />
                        </div>

                        {/* Password with eye toggle */}
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-slate-300">{t("auth_password")}</Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder={t("auth_placeholder_min_chars")}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:ring-purple-500 focus:border-purple-500 pr-11"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    aria-pressed={showPassword}
                                    tabIndex={-1}
                                    className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-white transition-colors"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password with eye toggle */}
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword" className="text-slate-300">{t("auth_confirm_password")}</Label>
                            <div className="relative">
                                <Input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder={t("auth_confirm_placeholder")}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:ring-purple-500 focus:border-purple-500 pr-11"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword((v) => !v)}
                                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                    aria-pressed={showConfirmPassword}
                                    tabIndex={-1}
                                    className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-white transition-colors"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 text-red-400 text-sm flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                                {error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl"
                        >
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    {t("auth_creating_account")}
                                </span>
                            ) : (
                                t("auth_create_account")
                            )}
                        </Button>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-700" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-slate-900 text-slate-500">{t("auth_or")}</span>
                            </div>
                        </div>

                        {/* Login Link */}
                        <Link href="/login">
                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full h-12 text-slate-400 hover:text-white hover:bg-slate-800"
                            >
                                {t("auth_already_have_account")}
                            </Button>
                        </Link>
                    </form>
                </CardContent>
            </Card>

            {/* Footer */}
            <p className="relative z-10 mt-8 text-sm text-slate-500">
                &copy; {new Date().getFullYear()} The Win Spot. {t("auth_all_rights_reserved")}
            </p>
        </div>
    );
}