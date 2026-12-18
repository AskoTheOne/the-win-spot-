// src/app/dashboard/layout.tsx
// Server-side paywall guard — runs before ANY dashboard page renders.
//
// Redirects to /choose-plan when:
//   1. User is not authenticated (defensive — middleware should catch this first)
//   2. Profile not found
//   3. Subscription status is not "active" (never paid, paused, cancelled, etc.)
//   4. Subscription period has expired (active flag stale, end date in the past)
//
// Super admins bypass all checks AND get the Admin Panel link in the sidebar.
//
// Why server-side and not middleware:
//   Middleware runs on every request (including public pages, the play page, etc.).
//   Adding a DB query there would slow down hot paths.
//   This layout only runs for /dashboard/* — exactly where we need the check.

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/admin";
import DashboardLayoutClient from "./layout-client";

export const dynamic = "force-dynamic"; // Never cache the auth check

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  // 1. Auth check (middleware should have already redirected, but be defensive)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 2. Load profile — single query, includes everything we need
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role, subscription_status, current_period_end")
    .eq("id", user.id)
    .single();

  // No profile row → treat as unpaid. Send to choose-plan.
  if (error || !profile) {
    redirect("/choose-plan");
  }

  const userIsAdmin = isAdmin(profile);

  // 3. Super admin bypass for the paywall
  if (!userIsAdmin) {
    // 4. Status must be "active"
    if (profile.subscription_status !== "active") {
      redirect("/choose-plan");
    }

    // 5. Period must not have expired
    if (profile.current_period_end) {
      const endDate = new Date(profile.current_period_end);
      if (endDate < new Date()) {
        await supabase
          .from("profiles")
          .update({ subscription_status: "paused" })
          .eq("id", user.id);
        redirect("/choose-plan");
      }
    } else {
      // current_period_end is null/missing — treat as never paid
      redirect("/choose-plan");
    }
  }

  // ✅ User is paid (or super admin). Render the dashboard.
  //    Pass isAdmin so the sidebar can conditionally show the "Admin Panel" link.
  return (
    <DashboardLayoutClient isAdmin={userIsAdmin}>
      {children}
    </DashboardLayoutClient>
  );
}