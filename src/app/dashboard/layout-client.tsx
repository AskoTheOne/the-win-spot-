"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LayoutDashboard, BarChart2, PlusCircle, List, Users, Palette, Settings, LogOut, Menu, Loader2, Shield, Sparkles, Ticket } from "lucide-react";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useLanguage } from "@/context/LanguageContext";
import { Logo } from "@/components/ui/logo";
import { ProfilesService } from "@/services/profiles.service";

function SidebarContent({
    pathname,
    onLinkClick,
    onSignOut,
    isSigningOut,
    isAdmin = false,
    credits = 0,
}: {
    pathname: string;
    onLinkClick?: () => void;
    onSignOut: () => void;
    isSigningOut: boolean;
    isAdmin?: boolean;
    credits?: number;
}) {
    const { t } = useLanguage();

   const navLinks = [
        { href: "/dashboard", label: t('nav_dashboard'), icon: LayoutDashboard },
        { href: "/dashboard/analytics", label: "Analytics", icon: BarChart2 },
        { href: "/dashboard/create", label: t('nav_create'), icon: PlusCircle },
        { href: "/dashboard/campaigns", label: t('nav_campaigns'), icon: List },
        { href: "/dashboard/requests", label: t('nav_requests'), icon: Sparkles },
        { href: "/dashboard/leads", label: t('nav_leads'), icon: Users },
        { href: "/redeem", label: "Redeem", icon: Ticket },
        { href: "/dashboard/branding", label: t('nav_branding'), icon: Palette },
        { href: "/dashboard/settings", label: t('nav_settings'), icon: Settings },
    ];

    return (
        <>
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-border/40">
                <Logo href="/dashboard" />
            </div>

            {/* Navigation Links */}
            <div className="flex-1 py-6 px-4 space-y-1">
                {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link key={link.href} href={link.href} onClick={onLinkClick}>
                            <Button
                                variant="ghost"
                                className={`w-full justify-start transition-colors ${isActive
                                    ? "bg-accent text-accent-foreground"
                                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                                    }`}
                            >
                                <link.icon className="me-2 h-5 w-5" />
                                {link.label}
                            </Button>
                        </Link>
                    );
                })}

                {/* Admin Link */}
                {isAdmin && (
                    <Link href="/admin" onClick={onLinkClick}>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-red-500 hover:text-red-400 hover:bg-red-500/10"
                        >
                            <Shield className="me-2 h-5 w-5" />
                            Admin Panel
                        </Button>
                    </Link>
                )}
            </div>

            {/* Footer Section */}
            <div className="p-4 border-t border-border/40 space-y-4 mt-auto">
                {/* Credit Badge */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <Sparkles className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm font-medium text-foreground">{credits}</span>
                    <span className="text-xs text-muted-foreground">{t('dashboard_stats_credits')}</span>
                </div>

                {/* Desktop Toggles (Language & Theme) - Only visible on LG screens */}
                <div className="hidden lg:flex items-center gap-2 px-2">
                    <LanguageSwitcher />
                    <ModeToggle />
                </div>

                {/* Sign Out Button */}
                <Button
                    variant="ghost"
                    onClick={onSignOut}
                    disabled={isSigningOut}
                    className="w-full justify-start text-red-500 hover:text-red-400 hover:bg-red-500/10"
                >
                    {isSigningOut ? (
                        <Loader2 className="me-2 h-5 w-5 animate-spin" />
                    ) : (
                        <LogOut className="me-2 h-5 w-5" />
                    )}
                    {isSigningOut ? t('logout') + "..." : t('logout')}
                </Button>
            </div>
        </>
    );
}

interface DashboardLayoutClientProps {
    children: React.ReactNode;
    isAdmin: boolean;
}

export default function DashboardLayoutClient({
    children,
    isAdmin,
}: DashboardLayoutClientProps) {
    const pathname = usePathname();
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);
    const [credits, setCredits] = useState(0);
    const { dir } = useLanguage();

    useEffect(() => {
        ProfilesService.getCredits().then(setCredits).catch(console.error);
    }, []);

    const handleSignOut = async () => {
        setIsSigningOut(true);
        try {
            const { logout } = await import("@/app/login/actions");
            await logout();
        } catch (error) {
            console.error("Error signing out:", error);
            setIsSigningOut(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans">
            {/* Desktop Sidebar */}
            <aside
                className="hidden md:flex w-64 bg-card flex-col fixed h-full z-10"
                style={{
                    [dir === 'rtl' ? 'right' : 'left']: 0,
                    borderInlineEnd: '1px solid hsl(var(--border) / 0.4)'
                }}
            >
                <SidebarContent
                    pathname={pathname}
                    onSignOut={handleSignOut}
                    isSigningOut={isSigningOut}
                    isAdmin={isAdmin}
                    credits={credits}
                />
            </aside>

            {/* Mobile Top Navbar */}
            <div className="md:hidden fixed top-0 start-0 end-0 h-16 bg-card border-b border-border/40 z-50 flex items-center justify-between px-4">
                <Logo href="/dashboard" />

                <div className="flex items-center gap-2">
                    {/* Mobile Header Buttons */}
                    <LanguageSwitcher />
                    <ModeToggle />
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground">
                                <Menu className="w-6 h-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side={dir === 'rtl' ? 'right' : 'left'} className="w-64 p-0 bg-card border-e border-border/40">
                            <SidebarContent
                                pathname={pathname}
                                onLinkClick={() => setIsSheetOpen(false)}
                                onSignOut={handleSignOut}
                                isSigningOut={isSigningOut}
                                isAdmin={isAdmin}
                                credits={credits}
                            />
                        </SheetContent>
                    </Sheet>
                </div>
            </div>

            {/* Content Wrapper — pt-16 on mobile reserves space for the fixed 64px top nav */}
            <div className="flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out pt-16 md:pt-0 ltr:md:ml-64 rtl:md:mr-64">
                {/* Desktop Sticky Header */}
                <header className="hidden md:flex lg:hidden justify-end items-center gap-2 px-8 py-4 border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <LanguageSwitcher />
                    <ModeToggle />
                </header>

                {/* Main Content Area */}
                <main className="flex-1 p-6 md:p-8 bg-background">
                    {children}
                </main>
            </div>
        </div>
    );
}
