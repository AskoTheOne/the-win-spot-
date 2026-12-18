// src/app/admin/trial-requests/page.tsx
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/admin";
import { getAllTrialRequests } from "@/app/actions/admin-trial-requests";
import { TrialRequestsTable } from "@/components/admin/TrialRequestsTable";

export const dynamic = "force-dynamic";

export default async function AdminTrialRequestsPage() {
  // Auth + admin guard
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!isAdmin(profile)) redirect("/dashboard");

  // Fetch requests server-side
  const result = await getAllTrialRequests();
  const requests = result.success ? result.requests || [] : [];

  // Counts for stat cards
  const pending = requests.filter((r) => r.status === "pending").length;
  const contacted = requests.filter((r) => r.status === "contacted").length;
  const converted = requests.filter((r) => r.status === "converted").length;
  const rejected = requests.filter((r) => r.status === "rejected").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Trial Requests</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage public free-trial requests from prospective customers.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-lg border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Pending
          </p>
          <p className="text-2xl font-bold mt-1">{pending}</p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Contacted
          </p>
          <p className="text-2xl font-bold mt-1">{contacted}</p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Converted
          </p>
          <p className="text-2xl font-bold mt-1">{converted}</p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Rejected
          </p>
          <p className="text-2xl font-bold mt-1">{rejected}</p>
        </div>
      </div>

      {/* Table */}
      <TrialRequestsTable initialRequests={requests} />
    </div>
  );
}