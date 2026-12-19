'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import { Gift, Loader2, CheckCircle, Mail, Globe, Sun, Moon } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

// Translation dictionary
const translations = {
    en: {
        headline: 'Stop',
        headlineHighlight: 'Boring',
        headlineSuffix: 'Your Customers.',
        subhead: 'We replace static forms with gamified Spin Wheels & Scratch Cards. Get 3x more leads.',
        badge: 'First 50 people get 1 Month FREE',
        placeholder: 'Enter your email address...',
        button: 'Join Early Access',
        buttonLoading: 'Joining...',
        success: "You're on the list!",
        successAlready: "You're already on the list!",
        successSubtext: "Keep an eye on your inbox. We'll notify you when we launch.",
        privacy: 'No spam, ever. Unsubscribe anytime.',
        error: 'Something went wrong. Please try again.',
        copyright: '© 2026 The Win Spot. All rights reserved.',
        betaBadge: 'Private Beta v1.0',
    },
    fr: {
        headline: 'Arrêtez',
        headlineHighlight: "d'ennuyer",
        headlineSuffix: 'vos clients.',
        subhead: 'Remplacez vos formulaires statiques par des roues et cartes à gratter. Obtenez 3x plus de leads.',
        badge: '1 mois GRATUIT pour les 50 premiers',
        placeholder: 'Entrez votre adresse email...',
        button: 'Rejoindre la Beta',
        buttonLoading: 'Inscription...',
        success: 'Vous êtes inscrit !',
        successAlready: 'Vous êtes déjà inscrit !',
        successSubtext: 'Surveillez votre boîte mail. Nous vous préviendrons du lancement.',
        privacy: 'Pas de spam. Désabonnez-vous à tout moment.',
        error: 'Une erreur est survenue. Veuillez réessayer.',
        copyright: '© 2026 The Win Spot. Tous droits réservés.',
        betaBadge: 'Beta Privée v1.0',
    },
    ar: {
        headline: 'توقف عن',
        headlineHighlight: 'إضجار',
        headlineSuffix: 'عملائك.',
        subhead: 'استبدل النماذج التقليدية بألعاب تفاعلية لزيادة مبيعاتك 3 أضعاف.',
        badge: 'شهر مجاني لأول 50 مشترك',
        placeholder: 'أدخل بريدك الإلكتروني...',
        button: 'انضم للقائمة الان',
        buttonLoading: 'جاري التسجيل...',
        success: 'تم تسجيلك بنجاح!',
        successAlready: 'أنت مسجل بالفعل!',
        successSubtext: 'راقب بريدك الإلكتروني. سنخبرك عند الإطلاق.',
        privacy: 'لا رسائل مزعجة. يمكنك إلغاء الاشتراك في أي وقت.',
        error: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
        copyright: '© 2026 The Win Spot. جميع الحقوق محفوظة.',
        betaBadge: 'النسخة التجريبية v1.0',
    },
};

type Lang = 'en' | 'fr' | 'ar';
type Theme = 'dark' | 'light';

export default function WaitlistPage() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [alreadyOnList, setAlreadyOnList] = useState(false);
    const [error, setError] = useState('');
    const [lang, setLang] = useState<Lang>('en');
    const [theme, setTheme] = useState<Theme>('dark');

    const t = translations[lang];
    const isRTL = lang === 'ar';
    const isDark = theme === 'dark';

    const cycleLang = () => {
        setLang((prev) => (prev === 'en' ? 'fr' : prev === 'fr' ? 'ar' : 'en'));
    };

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const supabase = createClient();

        const { error: insertError } = await supabase
            .from('waitlist')
            .insert({ email: email.trim().toLowerCase() });

        setIsLoading(false);

        if (insertError) {
            if (insertError.code === '23505') {
                setAlreadyOnList(true);
                setIsSuccess(true);
            } else {
                setError(t.error);
            }
            return;
        }

        setIsSuccess(true);
    };

    return (
        <div
            dir={isRTL ? 'rtl' : 'ltr'}
            className={`min-h-screen relative transition-colors duration-300 overflow-hidden font-sans selection:bg-violet-500/30 ${isDark ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-900'
                }`}
        >
            {/* BACKGROUND LAYERS */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {/* Grid Pattern */}
                <div
                    className={`absolute inset-0 ${isDark ? 'opacity-[0.4]' : 'opacity-[0.15]'}`}
                    style={{
                        backgroundImage: `linear-gradient(to right, rgba(128, 128, 128, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(128, 128, 128, 0.07) 1px, transparent 1px)`,
                        backgroundSize: '24px 24px',
                    }}
                ></div>

                {/* Glowing Orbs */}
                <div
                    className={`absolute top-0 ${isRTL ? 'right-1/4' : 'left-1/4'} w-96 h-96 rounded-full blur-[128px] animate-pulse ${isDark ? 'bg-violet-600/20' : 'bg-violet-400/15'
                        }`}
                />
                <div
                    className={`absolute bottom-0 ${isRTL ? 'left-1/4' : 'right-1/4'} w-96 h-96 rounded-full blur-[128px] animate-pulse ${isDark ? 'bg-amber-500/10' : 'bg-amber-400/10'
                        }`}
                />
            </div>

            {/* NAVBAR */}
            <nav
                className={`fixed top-0 w-full z-50 border-b backdrop-blur-xl transition-colors ${isDark ? 'bg-[#0f172a]/60 border-white/5' : 'bg-white/60 border-black/5'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Logo Image */}
                    <div className="relative w-36 h-10">
                        <Image
                            src={isDark ? 'https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/logo-light.png' : 'https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/logo-dark.png'}
                            alt="The Win Spot"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        {/* Language Toggle */}
                        <button
                            onClick={cycleLang}
                            className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full transition-colors ${isDark
                                    ? 'hover:bg-white/10 text-slate-300'
                                    : 'hover:bg-black/5 text-slate-600'
                                }`}
                        >
                            <Globe className="w-4 h-4" />
                            <span>{lang.toUpperCase()}</span>
                        </button>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className={`p-2.5 rounded-full transition-colors ${isDark ? 'hover:bg-white/10 text-slate-300' : 'hover:bg-black/5 text-slate-600'
                                }`}
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {/* Beta Badge */}
                        <div
                            className={`hidden sm:block text-xs font-medium px-3 py-1.5 rounded-full border ${isDark
                                    ? 'bg-white/5 border-white/10 text-slate-400'
                                    : 'bg-black/5 border-black/10 text-slate-500'
                                }`}
                        >
                            {t.betaBadge}
                        </div>
                    </div>
                </div>
            </nav>

            {/* MAIN CONTENT */}
            <main className="relative z-10 flex flex-col items-center min-h-screen px-4 pt-32 sm:pt-40">
                <div className="max-w-xl w-full text-center space-y-10 -mt-6">
                    {/* Offer Badge */}
                    <div className="flex justify-center">
                        <div
                            className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border backdrop-blur-md shadow-lg animate-pulse ${isDark
                                    ? 'bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border-amber-500/30 text-amber-100'
                                    : 'bg-gradient-to-r from-amber-100 to-yellow-100 border-amber-300 text-amber-800'
                                }`}
                        >
                            <Gift className="w-5 h-5" />
                            <span className="text-sm font-medium">{t.badge}</span>
                        </div>
                    </div>

                    {/* Hero Section */}
                    <div className="space-y-6">
                        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight">
                            {t.headline}{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
                                {t.headlineHighlight}
                            </span>{' '}
                            {t.headlineSuffix}
                        </h1>
                        <p
                            className={`text-lg sm:text-xl max-w-lg mx-auto leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'
                                }`}
                        >
                            {t.subhead}
                        </p>
                    </div>

                    {/* Form or Success State */}
                    {!isSuccess ? (
                        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
                            {/* Email Input */}
                            <div className="relative group">
                                <div
                                    className={`absolute inset-y-0 ${isRTL ? 'right-4' : 'left-4'} flex items-center pointer-events-none transition-colors group-focus-within:text-violet-400 ${isDark ? 'text-slate-500' : 'text-slate-400'
                                        }`}
                                >
                                    <Mail className="w-5 h-5" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder={t.placeholder}
                                    required
                                    disabled={isLoading}
                                    className={`w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-4 backdrop-blur-md border rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all text-base shadow-inner disabled:opacity-50 disabled:cursor-not-allowed ${isDark
                                            ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500'
                                            : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
                                        }`}
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading || !email}
                                className="w-full py-4 px-6 bg-gradient-to-r from-violet-600 via-purple-600 to-violet-600 hover:brightness-110 text-white font-bold text-base rounded-xl shadow-lg shadow-violet-900/40 hover:shadow-violet-900/60 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.98] transition-all duration-200"
                                style={{ backgroundSize: '200% auto' }}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>{t.buttonLoading}</span>
                                    </>
                                ) : (
                                    <span>{t.button}</span>
                                )}
                            </button>

                            {/* Error Message */}
                            {error && (
                                <p className="text-rose-400 text-sm mt-2 font-medium bg-rose-500/10 py-2 px-3 rounded-lg border border-rose-500/20">
                                    {error}
                                </p>
                            )}

                            <p className={`text-xs pt-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                {t.privacy}
                            </p>
                        </form>
                    ) : (
                        /* Success State */
                        <div
                            className={`mt-8 p-8 rounded-2xl backdrop-blur-md max-w-md mx-auto relative overflow-hidden group border ${isDark
                                    ? 'bg-emerald-500/5 border-emerald-500/20'
                                    : 'bg-emerald-50 border-emerald-200'
                                }`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-50" />
                            <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                                <div
                                    className={`w-16 h-16 rounded-full flex items-center justify-center border shadow-lg group-hover:scale-110 transition-transform duration-300 ${isDark
                                            ? 'bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/5'
                                            : 'bg-emerald-100 border-emerald-200'
                                        }`}
                                >
                                    <CheckCircle className="w-8 h-8 text-emerald-500" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold text-emerald-500">
                                        {alreadyOnList ? t.successAlready : t.success}
                                    </h3>
                                    <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                                        {t.successSubtext}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="absolute bottom-6 w-full text-center">
                    <p className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>{t.copyright}</p>
                </div>
            </main>
        </div>
    );
}
