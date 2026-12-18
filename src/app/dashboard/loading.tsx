// src/app/dashboard/loading.tsx
// Next.js auto-uses this as the loading UI for the dashboard route.
// The skeleton exactly mirrors the real dashboard layout to prevent CLS.

export default function DashboardLoading() {
    return (
        <div className="space-y-8 animate-pulse">
            {/* Header — matches h1 + subtitle */}
            <div>
                <div className="h-9 w-48 rounded-lg bg-muted/50" />
                <div className="h-5 w-72 rounded-lg bg-muted/50 mt-2" />
            </div>

            {/* Stats Row — 5-column grid matching actual page */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="h-[118px] rounded-xl bg-muted/50 border border-border/40"
                    />
                ))}
            </div>

            {/* Quick Actions — matches sm:grid-cols-3 */}
            <div>
                <div className="h-6 w-36 rounded-lg bg-muted/50 mb-4" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className="h-[88px] rounded-xl bg-muted/50 border border-border/40"
                        />
                    ))}
                </div>
            </div>

            {/* Charts + Table Row — matches lg:grid-cols-2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Chart Card — matches h-[300px] inner chart container */}
                <div className="rounded-xl bg-muted/50 border border-border/40 p-6 space-y-4">
                    <div className="h-5 w-40 rounded bg-muted/60" />
                    <div className="h-4 w-56 rounded bg-muted/40" />
                    <div className="h-[300px] rounded-lg bg-muted/30" />
                </div>

                {/* Table Card */}
                <div className="rounded-xl bg-muted/50 border border-border/40 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="h-5 w-36 rounded bg-muted/60" />
                            <div className="h-4 w-48 rounded bg-muted/40 mt-1" />
                        </div>
                        <div className="h-8 w-24 rounded bg-muted/40" />
                    </div>
                    {/* Table rows */}
                    <div className="space-y-3 pt-2">
                        <div className="h-10 rounded bg-muted/30" />
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="h-12 rounded bg-muted/20" />
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Activity Card */}
            <div className="rounded-xl bg-muted/50 border border-border/40 p-6 space-y-4">
                <div className="h-5 w-40 rounded bg-muted/60" />
                <div className="h-4 w-56 rounded bg-muted/40" />
                <div className="space-y-4 pt-2">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex items-center justify-between">
                            <div className="space-y-1">
                                <div className="h-4 w-48 rounded bg-muted/30" />
                                <div className="h-3 w-24 rounded bg-muted/20" />
                            </div>
                            <div className="h-4 w-16 rounded bg-muted/20" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}