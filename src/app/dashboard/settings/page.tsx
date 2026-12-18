"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { User, Shield, CreditCard, Save, Loader2, ExternalLink, CalendarClock, Edit2, AlertTriangle, Info } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/context/LanguageContext";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { PLAN_CONFIG, PlanType } from "@/lib/plan-config";
import { deleteAccountAction } from "@/app/actions/settings";
import { changePassword } from "@/app/actions/change-password";

interface SubscriptionData {
    plan_type: string;
    subscription_status: string;
    current_period_end: string | null;
    payment_method?: string | null;
    pending_plan_type?: string | null;
}

export default function SettingsPage() {
    const { t, language } = useLanguage();
    const router = useRouter();
    const [isLoadingSub, setIsLoadingSub] = useState(true);
    const [subscription, setSubscription] = useState<SubscriptionData | null>(null);

    // Profile state
    const [isSavingProfile, setIsSavingProfile] = useState(false);
    const [businessName, setBusinessName] = useState("");
    const [phone, setPhone] = useState("");

    // Email state
    const [email, setEmail] = useState("");
    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [initialEmail, setInitialEmail] = useState("");

    // Password state
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Delete Account state
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteConfirmText, setDeleteConfirmText] = useState("");
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isBankTransferDialogOpen, setIsBankTransferDialogOpen] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            const supabase = createClient();
            try {
                const { data: { user } } = await supabase.auth.getUser();

                if (!user) {
                    // Removed router.push("/login") to prevent redirect loops.
                    // If this is a false negative, the server already verified the session.
                    return;
                }

                setEmail(user.email || "");
                setInitialEmail(user.email || "");

                const { data: profile, error } = await supabase
                    .from("profiles")
                    .select("business_name, plan_type, subscription_status, current_period_end, payment_method, pending_plan_type")
                    .eq("id", user.id)
                    .single();

                if (error) {
                    console.error("Error fetching profile:", error);
                    return;
                }

                setBusinessName(profile?.business_name || "");
                // Phone is currently not natively stored in the profiles table in Supabase
                // setPhone(profile?.phone || "");
                setSubscription({
                    plan_type: profile?.plan_type || "none",
                    subscription_status: profile?.subscription_status || "inactive",
                    current_period_end: profile?.current_period_end || null,
                    payment_method: ((profile as Record<string, unknown>)?.payment_method as string) || null,
                    pending_plan_type: ((profile as Record<string, unknown>)?.pending_plan_type as string) || null,
                });
            } catch (error) {
                console.error("Error in fetchProfile:", error);
            } finally {
                setIsLoadingSub(false);
            }
        };

        fetchProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function handleSaveProfile() {
        const supabase = createClient();
        setIsSavingProfile(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
            // Update Auth Email if changed
            if (email !== initialEmail) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    toast.error(t('settings_toast_invalid_email'));
                    setIsSavingProfile(false);
                    return;
                }

                const { error: emailError } = await supabase.auth.updateUser({ email });
                if (emailError) {
                    toast.error(emailError.message);
                    setIsSavingProfile(false);
                    return;
                } else {
                    toast.success(t('settings_toast_verification_sent'));
                    setInitialEmail(email);
                    setIsEditingEmail(false);
                }
            }

            // Update Profile Table
            const { error: profileError } = await supabase
                .from('profiles')
                .update({
                    business_name: businessName
                })
                .eq('id', user.id);

            if (profileError) {
                toast.error(t('settings_toast_save_failed'));
            } else {
                toast.success(t('settings_toast_save_success'));
            }
        }
        setIsSavingProfile(false);
    }

    async function handleChangePassword() {
        if (!currentPassword || !newPassword || !confirmPassword) {
            toast.error(t('settings_toast_fill_passwords'));
            return;
        }

        if (newPassword.length < 6) {
            toast.error(t('settings_toast_pass_short'));
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error(t('settings_toast_pass_mismatch'));
            return;
        }

        setIsChangingPassword(true);

        const result = await changePassword(currentPassword, newPassword);

        if (result.success) {
            toast.success(t('settings_toast_pass_success'));
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } else {
            toast.error(result.error || t('settings_toast_pass_failed'));
        }

        setIsChangingPassword(false);
    }

    async function handleDeleteAccount() {
        if (deleteConfirmText !== "DELETE") return;

        setIsDeleting(true);
        const result = await deleteAccountAction();

        if (result.success) {
            toast.success(t('settings_toast_delete_success'));
            const { logout } = await import("@/app/login/actions");
            await logout();
            // router.push("/login") is no longer needed since logout() handles redirect
        } else {
            toast.error(result.error || t('settings_toast_delete_failed'));
            setIsDeleting(false);
        }
    }

    // Helper: Map plan_type to readable name and config
    const getPlanConfig = (type: string) => {
        return PLAN_CONFIG[type as PlanType] || null;
    };

    const getPlanName = (type: string) => {
        const config = getPlanConfig(type);
        return config ? config.label : "Free / Basic";
    };

    // Helper: Calculate days remaining
    const getDaysRemaining = (endDateStr: string | null) => {
        if (!endDateStr) return 0;
        const end = new Date(endDateStr);
        const now = new Date();
        const diffTime = end.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const daysLeft = subscription ? getDaysRemaining(subscription.current_period_end) : 0;
    const isUrgent = daysLeft < 3;
    const planName = subscription ? getPlanName(subscription.plan_type) : "Loading...";
    const planLimits = subscription ? getPlanConfig(subscription.plan_type) : null;

    const getCampaignsLabel = (limit: number) => {
        if (limit >= 9999) {
            return t('plan_feat_active_unlimited');
        }
        if (language === 'en') {
            return limit === 1 ? '1 Active Campaign' : `${limit} Active Campaigns`;
        }
        if (language === 'fr') {
            return limit === 1 ? '1 Campagne active' : `${limit} Campagnes actives`;
        }
        if (language === 'ar') {
            if (limit === 1) return 'حملة واحدة نشطة';
            if (limit === 2) return 'حملتان نشطتان';
            if (limit >= 3 && limit <= 10) return `${limit} حملات نشطة`;
            return `${limit} حملة نشطة`;
        }
        return limit === 1 ? `${limit} Active Campaign` : `${limit} Active Campaigns`;
    };

    const getCreditsLabel = (credits: number) => {
        if (language === 'en') {
            return credits === 1 ? '1 Design Credit' : `${credits} Design Credits`;
        }
        if (language === 'fr') {
            return credits === 1 ? '1 Crédit Design' : `${credits} Crédits Design`;
        }
        if (language === 'ar') {
            if (credits === 1) return 'رصيد تصميم واحد';
            if (credits === 2) return 'رصيدا تصميم';
            if (credits >= 3 && credits <= 10) return `${credits} أرصدة تصميم`;
            return `${credits} رصيد تصميم`;
        }
        return credits === 1 ? `${credits} Design Credit` : `${credits} Design Credits`;
    };

    const [isLoadingPortal, setIsLoadingPortal] = useState(false);

    async function handleManageSubscription() {
        if (subscription?.payment_method === "bank_transfer") {
            setIsBankTransferDialogOpen(true);
            return;
        }

        // Trial or no plan → send to choose-plan page
        if (!subscription || subscription.plan_type === "trial" || subscription.plan_type === "none") {
            router.push("/choose-plan");
            return;
        }

        // Paid plan but no LS customer ID yet → also send to choose-plan
        setIsLoadingPortal(true);
        try {
            const res = await fetch("/api/billing/portal");
            const data = await res.json();

            if (!res.ok || !data.url) {
                // Fallback: redirect to choose-plan if portal not available
                router.push("/choose-plan");
                return;
            }

            window.open(data.url, "_blank");
        } catch {
            router.push("/choose-plan");
        } finally {
            setIsLoadingPortal(false);
        }
    }

    return (
        <div className="space-y-8 max-w-3xl pb-20">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-foreground">{t('settings_title') || "Settings"}</h1>
                <p className="text-muted-foreground mt-1">{t('settings_subtitle') || "Manage your account settings and preferences"}</p>
            </div>

            {/* Section 1: Profile */}
            <Card className="bg-card border-border backdrop-blur-sm bg-card/50">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                            <User className="w-5 h-5 text-purple-500" />
                        </div>
                        <div>
                            <CardTitle className="text-foreground">{t('settings_profile_title') || "Profile Settings"}</CardTitle>
                            <CardDescription className="text-muted-foreground">{t('settings_profile_desc') || "Update your personal details"}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="businessName" className="text-foreground">{t('settings_business_name') || "Business Name"}</Label>
                            <Input
                                id="businessName"
                                placeholder={t('settings_placeholder_company')}
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                                className="bg-background/50 border-input text-foreground focus:ring-purple-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-foreground">{t('settings_phone') || "Phone Number"}</Label>
                            <Input
                                id="phone"
                                type="tel"
                                placeholder={t('settings_placeholder_phone')}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="bg-background/50 border-input text-foreground focus:ring-purple-500 transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="email" className="text-foreground">{t('settings_email') || "Email Address"}</Label>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
                                onClick={() => setIsEditingEmail(!isEditingEmail)}
                            >
                                <Edit2 className="w-3 h-3 mr-1" />
                                {isEditingEmail ? t('settings_cancel') : t('settings_edit')}
                            </Button>
                        </div>
                        <Input
                            id="email"
                            type="email"
                            placeholder={t('settings_placeholder_email')}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={!isEditingEmail}
                            className={`transition-all ${!isEditingEmail ? "bg-muted/30 border-transparent text-foreground/70" : "bg-background/50 border-input text-foreground focus:ring-purple-500"}`}
                        />
                        {isEditingEmail && (
                            <p className="text-xs text-amber-500 mt-1">{t('settings_email_reverify')}</p>
                        )}
                    </div>
                    <div className="flex justify-end pt-2">
                        <Button
                            onClick={handleSaveProfile}
                            disabled={isSavingProfile}
                            className="bg-purple-600 hover:bg-purple-700 text-white transition-all w-full sm:w-auto"
                        >
                            {isSavingProfile ? (
                                <Loader2 className="w-4 h-4 me-2 animate-spin" />
                            ) : (
                                <Save className="w-4 h-4 me-2" />
                            )}
                            {t('settings_save_button') || "Save Changes"}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Section 2: Subscription */}
            <Card className="bg-card border-border backdrop-blur-sm bg-card/50">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-green-500" />
                        </div>
                        <div>
                            <CardTitle className="text-foreground">{t('settings_subscription_title') || "Subscription"}</CardTitle>
                            <CardDescription className="text-muted-foreground">{t('settings_subscription_desc') || "Manage your billing and plan"}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoadingSub ? (
                        <div className="flex py-8 justify-center">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 rounded-lg bg-background/40 border border-border">
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-muted-foreground">{t('settings_current_plan')}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xl font-bold text-foreground">{planName}</span>
                                            <Badge variant={subscription?.subscription_status === 'active' ? 'default' : 'secondary'} className="capitalize bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 shadow-none border-0">
                                                {subscription?.subscription_status || t('settings_inactive')}
                                            </Badge>
                                        </div>
                                    </div>

                                    {planLimits && (
                                        <div className="text-sm text-muted-foreground/80 flex items-center gap-1.5 bg-black/20 p-2 rounded-md">
                                            <span>{getCampaignsLabel(planLimits.campaignLimit)}</span>
                                            <span>•</span>
                                            <span>{getCreditsLabel(planLimits.flyerCredits)}</span>
                                        </div>
                                    )}

                                    {subscription?.current_period_end && (
                                        <div className={`flex items-center gap-1.5 pt-1 text-sm font-medium ${isUrgent ? 'text-red-500' : 'text-emerald-500'}`}>
                                            <CalendarClock className="w-3.5 h-3.5" />
                                            <span>
                                                {daysLeft > 0
                                                    ? `${isUrgent ? t('settings_expires') : t('settings_renews')} ${t('settings_in_days').replace('{days}', daysLeft.toString())}`
                                                    : t('settings_expired')}
                                            </span>
                                        </div>
                                    )}

                                    {subscription?.pending_plan_type && subscription.pending_plan_type !== "none" && (
                                        <div className="bg-purple-500/10 border border-purple-500/30 p-4 rounded-lg mt-3 flex items-start gap-2.5 max-w-md">
                                            <Info className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                                            <div className="text-sm">
                                                <p className="text-foreground font-semibold">
                                                    {t("settings_scheduled_change")}
                                                </p>
                                                <p className="text-muted-foreground mt-1.5 leading-relaxed">
                                                    {t("settings_scheduled_change_desc").replace("{planName}", getPlanName(subscription.pending_plan_type))}
                                                </p>
                                                <Button
                                                    size="sm"
                                                    onClick={() => {
                                                        const whatsappNumber = "212610844929";
                                                        const message = t("settings_wa_change_msg")
                                                            .replace("{planName}", getPlanName(subscription?.pending_plan_type || ""));
                                                        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
                                                    }}
                                                    className="mt-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs h-7 rounded-md font-bold flex items-center gap-1.5 border-0 shadow-sm transition-all"
                                                >
                                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.002 5.234 5.232 0 11.661 0c3.11.001 6.033 1.213 8.239 3.417 2.206 2.204 3.417 5.127 3.417 8.24-.002 6.435-5.232 11.668-11.66 11.668-2.015-.001-3.996-.521-5.748-1.516L0 24zm6.59-4.877c1.72.102 2.454.518 3.865 1.134l.322.189c4.954-2.88 7.371-5.83 7.82-8.91.43-2.95-.91-5.18-2.12-6.38-1.21-1.2-3.15-2.02-5.46-2.02-5.01 0-9.08 4.07-9.08 9.07 0 2.15.78 4.1 2.08 5.61l.209.243-.996 3.637 3.731-.968.172.102z"/>
                                                    </svg>
                                                    {t("settings_btn_activate_wa")}
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <Button
                                    onClick={handleManageSubscription}
                                    disabled={isLoadingPortal}
                                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-md shadow-purple-500/20 transition-all"
                                >
                                    {isLoadingPortal ? (
                                        <Loader2 className="w-4 h-4 me-2 animate-spin" />
                                    ) : (
                                        <ExternalLink className="w-4 h-4 me-2" />
                                    )}
                                    {subscription?.plan_type === "trial" || subscription?.plan_type === "none" || !subscription
                                        ? t('settings_upgrade_plan')
                                        : t('settings_manage_sub')}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground text-center">
                                {t('settings_need_higher_limits')}
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Section 3: Security */}
            <Card className="bg-card border-border backdrop-blur-sm bg-card/50">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            <Shield className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                            <CardTitle className="text-foreground">{t('settings_security_title') || "Security"}</CardTitle>
                            <CardDescription className="text-muted-foreground">{t('settings_security_desc') || "Update your password"}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="currentPassword" className="text-foreground">{t('settings_current_password') || "Current Password"}</Label>
                        <Input
                            id="currentPassword"
                            type="password"
                            placeholder="••••••••"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="bg-background/50 border-input text-foreground focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="newPassword" className="text-foreground">{t('settings_new_password') || "New Password"}</Label>
                            <Input
                                id="newPassword"
                                type="password"
                                placeholder="••••••••"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="bg-background/50 border-input text-foreground focus:ring-blue-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword" className="text-foreground">{t('settings_confirm_password') || "Confirm Password"}</Label>
                            <Input
                                id="confirmPassword"
                                type="password"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="bg-background/50 border-input text-foreground focus:ring-blue-500 transition-all"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end pt-2">
                        <Button
                            onClick={handleChangePassword}
                            disabled={isChangingPassword}
                            className="bg-blue-600 hover:bg-blue-700 text-white transition-all w-full sm:w-auto"
                        >
                            {isChangingPassword ? (
                                <Loader2 className="w-4 h-4 me-2 animate-spin" />
                            ) : null}
                            {t('settings_change_password') || "Update Password"}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Danger Zone */}
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="danger-zone" className="border-destructive/30 border rounded-lg bg-destructive/5 overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-destructive/10 transition-colors">
                        <div className="flex items-center gap-3">
                            <AlertTriangle className="w-5 h-5 text-destructive" />
                            <span className="text-destructive font-semibold">{t('settings_danger_zone') || "Danger Zone"}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6 pt-2">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-lg bg-background/50 border border-destructive/20 mt-2">
                            <div>
                                <p className="text-foreground font-medium">{t('settings_delete_account') || "Delete Account"}</p>
                                <p className="text-sm text-muted-foreground mt-1">{t('settings_delete_desc')}</p>
                            </div>

                            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="destructive" className="whitespace-nowrap shadow-sm shadow-destructive/20 transition-all">
                                        {t('settings_delete_account') || "Delete Account"}
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[425px] border-destructive/30 bg-card">
                                    <DialogHeader>
                                        <DialogTitle className="text-destructive flex items-center gap-2">
                                            <AlertTriangle className="w-5 h-5" />
                                            {t('settings_delete_dialog_title')}
                                        </DialogTitle>
                                        <DialogDescription className="text-muted-foreground pt-2">
                                            {t('settings_delete_dialog_desc')}
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="py-4 space-y-4">
                                        <p className="text-sm font-medium text-foreground">
                                            {t('settings_delete_type_confirm').replace('{deleteText}', 'DELETE')}
                                        </p>
                                        <Input
                                            value={deleteConfirmText}
                                            onChange={(e) => setDeleteConfirmText(e.target.value)}
                                            placeholder={t('settings_delete_placeholder')}
                                            className="border-destructive/50 focus-visible:ring-destructive"
                                        />
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} disabled={isDeleting}>
                                            {t('settings_cancel')}
                                        </Button>
                                        <Button
                                            variant="destructive"
                                            onClick={handleDeleteAccount}
                                            disabled={deleteConfirmText !== "DELETE" || isDeleting}
                                        >
                                            {isDeleting ? <Loader2 className="w-4 h-4 me-2 animate-spin" /> : null}
                                            {t('settings_delete_btn_confirm')}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            {/* Bank Transfer Management Dialog */}
            <Dialog open={isBankTransferDialogOpen} onOpenChange={setIsBankTransferDialogOpen}>
                <DialogContent className="sm:max-w-[425px] border-border bg-card">
                    <DialogHeader>
                        <DialogTitle className="text-foreground flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.002 5.234 5.232 0 11.661 0c3.11.001 6.033 1.213 8.239 3.417 2.206 2.204 3.417 5.127 3.417 8.24-.002 6.435-5.232 11.668-11.66 11.668-2.015-.001-3.996-.521-5.748-1.516L0 24zm6.59-4.877c1.72.102 2.454.518 3.865 1.134l.322.189c4.954-2.88 7.371-5.83 7.82-8.91.43-2.95-.91-5.18-2.12-6.38-1.21-1.2-3.15-2.02-5.46-2.02-5.01 0-9.08 4.07-9.08 9.07 0 2.15.78 4.1 2.08 5.61l.209.243-.996 3.637 3.731-.968.172.102z"/>
                                </svg>
                            </span>
                            {t("settings_manage_sub")}
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground pt-3 text-sm leading-relaxed">
                            {t("settings_manage_sub_desc")}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-6 flex flex-col sm:flex-row gap-3">
                        <Button variant="outline" onClick={() => setIsBankTransferDialogOpen(false)} className="w-full sm:w-auto">
                            {t('settings_cancel')}
                        </Button>
                        <Button
                            onClick={() => {
                                const whatsappNumber = "212610844929";
                                const message = t("settings_wa_manage_msg");
                                window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
                                setIsBankTransferDialogOpen(false);
                            }}
                            className="bg-green-600 hover:bg-green-700 text-white font-bold w-full sm:w-auto flex items-center justify-center gap-2 border-0"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.002 5.234 5.232 0 11.661 0c3.11.001 6.033 1.213 8.239 3.417 2.206 2.204 3.417 5.127 3.417 8.24-.002 6.435-5.232 11.668-11.66 11.668-2.015-.001-3.996-.521-5.748-1.516L0 24zm6.59-4.877c1.72.102 2.454.518 3.865 1.134l.322.189c4.954-2.88 7.371-5.83 7.82-8.91.43-2.95-.91-5.18-2.12-6.38-1.21-1.2-3.15-2.02-5.46-2.02-5.01 0-9.08 4.07-9.08 9.07 0 2.15.78 4.1 2.08 5.61l.209.243-.996 3.637 3.731-.968.172.102z"/>
                            </svg>
                            {t("settings_btn_contact_wa")}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
