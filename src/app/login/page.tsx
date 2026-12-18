"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, AlertCircle, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { login } from "./actions";
import { useLanguage } from "@/context/LanguageContext";

export default function LoginPage() {
    const { t } = useLanguage();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        const formData = new FormData();
        formData.append("email", email);
        formData.append("password", password);
        formData.append("rememberMe", rememberMe.toString());

        try {
            const result = await login(formData);

            if (result?.error) {
                setError(result.error);
                setIsLoading(false);
            }
            // If success, the action redirects automatically
        } catch (err: any) {
            if (err.message === "NEXT_REDIRECT") {
                return;
            }
            setError(t('something_went_wrong'));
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
                {t('auth_back_to_home')}
            </Link>

            {/* Logo */}
            <Logo className="relative z-10 mb-8 flex items-center gap-2 group text-2xl" />

            {/* Login Card */}
            <Card className="relative z-10 w-full max-w-md bg-slate-900 border-slate-800 text-white shadow-2xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">{t('auth_welcome_back')}</CardTitle>
                    <CardDescription className="text-slate-400">
                        {t('auth_sign_in_desc')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                {error}
                            </div>
                        )}

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-300">
                                {t('auth_email')}
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder={t('auth_placeholder_email')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-slate-950 border-slate-700 text-white placeholder:text-slate-500 h-12"
                            />
                        </div>

                        {/* Password with eye toggle */}
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-slate-300">
                                {t('auth_password')}
                            </Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder={t('auth_password_placeholder')}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="bg-slate-950 border-slate-700 text-white placeholder:text-slate-500 h-12 pr-11"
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

                        {/* Remember Me */}
                        <div className="flex items-center gap-3">
                            <Checkbox
                                id="rememberMe"
                                checked={rememberMe}
                                onCheckedChange={(checked) => setRememberMe(checked === true)}
                                className="border-slate-600 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                            />
                            <Label
                                htmlFor="rememberMe"
                                className="text-sm text-slate-400 cursor-pointer select-none"
                            >
                                {t('auth_remember_me')}
                            </Label>
                        </div>

                        {/* Submit */}
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-lg"
                        >
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    {t('auth_signing_in')}
                                </span>
                            ) : (
                                t('auth_sign_in')
                            )}
                        </Button>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-700" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-slate-900 text-slate-500">{t('auth_or')}</span>
                            </div>
                        </div>

                        {/* Register Link */}
                        <Link href="/register">
                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full h-12 text-slate-400 hover:text-white hover:bg-slate-800"
                            >
                                {t('auth_dont_have_account')}
                            </Button>
                        </Link>
                    </form>
                </CardContent>
            </Card>

            {/* Footer */}
            <p className="relative z-10 mt-6 text-slate-600 text-sm">
                © {new Date().getFullYear()} The Win Spot. {t('auth_all_rights_reserved')}
            </p>
        </div>
    );
}
