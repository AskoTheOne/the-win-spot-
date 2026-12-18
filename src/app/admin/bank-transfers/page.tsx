// src/app/admin/bank-transfers/page.tsx
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/admin";
import { getAllBankTransfers } from "@/app/actions/bank-transfers";
import { BankTransfersTable } from "@/components/admin/BankTransfersTable";

export const dynamic = "force-dynamic";

export default async function AdminBankTransfersPage() {
  // Auth + Admin guard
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
  const result = await getAllBankTransfers();
  const requests = result.success ? result.requests || [] : [];

  // Counts for statistics cards
  const pending = requests.filter((r) => r.status === "pending").length;
  const approved = requests.filter((r) => r.status === "approved").length;
  const rejected = requests.filter((r) => r.status === "rejected").length;
  
  // Total approved volume
  const totalVolume = requests
    .filter((r) => r.status === "approved")
    .reduce((sum, r) => sum + Number(r.amount), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Bank Transfer Requests</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Review receipt uploads, verify bank deposits, and activate plan subscriptions.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-lg border bg-card p-4 shadow-sm">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            Pending Approval
          </p>
          <p className="text-2xl font-bold mt-1 text-amber-500">{pending}</p>
        </div>
        <div className="rounded-lg border bg-card p-4 shadow-sm">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            Approved
          </p>
          <p className="text-2xl font-bold mt-1 text-green-500">{approved}</p>
        </div>
        <div className="rounded-lg border bg-card p-4 shadow-sm">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            Rejected
          </p>
          <p className="text-2xl font-bold mt-1 text-red-500">{rejected}</p>
        </div>
        <div className="rounded-lg border bg-card p-4 shadow-sm">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            Total Revenue Volume
          </p>
          <p className="text-2xl font-bold mt-1 text-purple-500">{totalVolume.toLocaleString()} MAD</p>
        </div>
      </div>

      {/* Interactive Table */}
      <BankTransfersTable initialRequests={requests} />
    </div>
  );
}
