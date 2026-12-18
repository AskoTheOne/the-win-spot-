import { createClient } from "@/lib/supabase/server";
import { getUserRole } from "@/lib/admin";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Users, UserPlus, FileImage, Sparkles, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPendingRequestsCount } from "@/app/actions/admin-flyer-requests";
import { getPendingTrialRequestsCount } from "@/app/actions/admin-trial-requests";
import { getPendingBankTransfersCount } from "@/app/actions/bank-transfers";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();

    // 1. Check Authentication + Role
    const userRole = await getUserRole(supabase);

    if (!userRole) {
        redirect("/login");
    }

    if (!userRole.isAdmin) {
        redirect("/dashboard");
    }

    // Fetch pending counts in parallel — queries run at once instead of one-after-the-other
    const [pendingDesignCount, pendingTrialCount, pendingTransfersCount] = await Promise.all([
        getPendingRequestsCount(),
        getPendingTrialRequestsCount(),
        getPendingBankTransfersCount(),
    ]);

    return (
        <div className="min-h-screen bg-muted/20">
            {/* Top Navigation */}
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="flex h-16 items-center px-6">
                    <div className="flex items-center gap-2 font-bold mr-8">
                        <span className="text-xl">🛠️ Super Admin</span>
                    </div>

                    <nav className="flex items-center gap-6 text-sm font-medium">
                        <Link
                            href="/admin"
                            className="flex items-center gap-2 transition-colors hover:text-foreground/80 text-foreground"
                        >
                            <Users className="h-4 w-4" />
                            Users
                        </Link>
                        <Link
                            href="/admin/onboarding"
                            className="flex items-center gap-2 transition-colors hover:text-foreground/80 text-muted-foreground"
                        >
                            <UserPlus className="h-4 w-4" />
                            Onboard New
                        </Link>
                        <Link
                            href="/admin/trial-requests"
                            className="flex items-center gap-2 transition-colors hover:text-foreground/80 text-muted-foreground"
                        >
                            <Sparkles className="h-4 w-4" />
                            Trial Requests
                            {pendingTrialCount > 0 && (
                                <span className="bg-green-500/20 text-green-600 dark:text-green-400 text-xs font-bold rounded-full px-1.5 py-0.5 leading-none">
                                    {pendingTrialCount}
                                </span>
                            )}
                        </Link>
                        <Link
                            href="/admin/design-requests"
                            className="flex items-center gap-2 transition-colors hover:text-foreground/80 text-muted-foreground"
                        >
                            <FileImage className="h-4 w-4" />
                            Design Requests
                            {pendingDesignCount > 0 && (
                                <span className="bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-xs font-bold rounded-full px-1.5 py-0.5 leading-none">
                                    {pendingDesignCount}
                                </span>
                            )}
                        </Link>
                        <Link
                            href="/admin/bank-transfers"
                            className="flex items-center gap-2 transition-colors hover:text-foreground/80 text-muted-foreground"
                        >
                            <CreditCard className="h-4 w-4" />
                            Bank Transfers
                            {pendingTransfersCount > 0 && (
                                <span className="bg-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-bold rounded-full px-1.5 py-0.5 leading-none">
                                    {pendingTransfersCount}
                                </span>
                            )}
                        </Link>
                    </nav>

                    <div className="ml-auto flex items-center gap-2">
                        <Link href="/dashboard">
                            <Button variant="ghost" size="sm">
                                Exit to App
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-10 w-full">
                {children}
            </main>
        </div>
    );
}