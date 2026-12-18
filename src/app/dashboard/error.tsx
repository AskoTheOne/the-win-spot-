"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function DashboardError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to console for debugging
        console.error("Dashboard error:", error);
    }, [error]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <div className="w-full max-w-md space-y-6 rounded-lg border border-border bg-card p-8 text-center shadow-lg">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                    <AlertCircle className="h-8 w-8 text-destructive" />
                </div>

                <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-foreground">
                        Something went wrong
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        An error occurred while loading the dashboard. Please try again.
                    </p>
                </div>

                {process.env.NODE_ENV === "development" && error.message && (
                    <div className="rounded-md bg-muted p-3 text-start">
                        <p className="text-xs font-mono text-muted-foreground break-words">
                            {error.message}
                        </p>
                    </div>
                )}

                <Button
                    onClick={reset}
                    className="w-full"
                    size="lg"
                >
                    Try Again
                </Button>
            </div>
        </div>
    );
}
