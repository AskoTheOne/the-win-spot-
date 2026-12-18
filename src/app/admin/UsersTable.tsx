// src/components/admin/UsersTable.tsx
"use client";

import { differenceInCalendarDays } from "date-fns";
import { useState } from "react";
import {
  type AdminUser,
  toggleUserStatus,
  deleteUser,
  resetUserPassword,
} from "@/app/actions/admin-users";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Pause,
  Play,
  Trash2,
  CalendarClock,
  User,
  Loader2,
  Key,
  Copy,
  Check,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { RenewSubscriptionModal } from "../../components/admin/RenewSubscriptionModal";

export function UsersTable({ initialUsers }: { initialUsers: AdminUser[] }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");

  // Password Reset Modal
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [userToReset, setUserToReset] = useState<AdminUser | null>(null);
  const [newPassword, setNewPassword] = useState<string | null>(null);

  // Renew Subscription Modal
  const [isRenewOpen, setIsRenewOpen] = useState(false);
  const [userToRenew, setUserToRenew] = useState<AdminUser | null>(null);

  // Client-side filtering
  const filteredUsers = initialUsers.filter((user) => {
    const lowerQuery = searchQuery.toLowerCase();
    const matchesSearch =
      (user.business_name || "").toLowerCase().includes(lowerQuery) ||
      (user.email || "").toLowerCase().includes(lowerQuery);
    const matchesStatus =
      statusFilter === "all" || user.subscription_status === statusFilter;
    const matchesPlan =
      planFilter === "all" || user.plan_type === planFilter;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const isLoading = loadingId !== null;

  async function handleToggle(userId: string, currentStatus: string) {
    setLoadingId(userId);
    const result = await toggleUserStatus(userId, currentStatus);
    setLoadingId(null);
    result.success
      ? toast.success(result.message)
      : toast.error(result.error);
  }

  async function handleDelete(userId: string) {
    if (
      !confirm(
        "Are you sure you want to delete this user? This cannot be undone."
      )
    )
      return;
    setLoadingId(userId);
    const result = await deleteUser(userId);
    setLoadingId(null);
    result.success
      ? toast.success(result.message)
      : toast.error(result.error);
  }

  function openResetModal(user: AdminUser) {
    setUserToReset(user);
    setNewPassword(null);
    setIsResetOpen(true);
  }

  async function confirmResetPassword() {
    if (!userToReset) return;
    setLoadingId(userToReset.id);
    const result = await resetUserPassword(userToReset.id);
    setLoadingId(null);
    if (result.success && result.newPassword) {
      setNewPassword(result.newPassword);
      toast.success("Password reset successfully");
    } else {
      toast.error(result.error);
    }
  }

  function copyToClipboard() {
    if (newPassword) {
      navigator.clipboard.writeText(newPassword);
      toast.success("Password copied to clipboard");
    }
  }

  function handleCloseReset() {
    setIsResetOpen(false);
    setUserToReset(null);
    setNewPassword(null);
  }

  function openRenewModal(user: AdminUser) {
    setUserToRenew(user);
    setIsRenewOpen(true);
  }

  // Helpers
  const getDaysLeft = (dateStr: string) => {
    if (!dateStr) return 0;
    return differenceInCalendarDays(new Date(dateStr), new Date());
  };

  const getPlanBadge = (planType: string) => {
    if (planType === "trial") return { label: "Free Trial", className: "bg-blue-500/15 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 border-blue-500/20" };
    if (planType.startsWith("starter")) return { label: planType.includes("yearly") ? "Starter Yearly" : "Starter Monthly", className: "bg-green-500/15 text-green-600 dark:bg-green-500/10 dark:text-green-400 border-green-500/20" };
    if (planType.startsWith("growth")) return { label: planType.includes("yearly") ? "Growth Yearly" : "Growth Monthly", className: "bg-purple-500/15 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400 border-purple-500/20" };
    if (planType.startsWith("business")) return { label: planType.includes("yearly") ? "Business Yearly" : "Business Monthly", className: "bg-amber-500/15 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 border-amber-500/20" };
    return { label: planType, className: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400" };
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-card p-4 rounded-lg border shadow-sm">
        <Input
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="sm:max-w-xs"
        />
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
            </SelectContent>
          </Select>
          <Select value={planFilter} onValueChange={setPlanFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plans</SelectItem>
              <SelectItem value="trial">Trial</SelectItem>
              <SelectItem value="starter_monthly">Starter Monthly</SelectItem>
              <SelectItem value="starter_yearly">Starter Yearly</SelectItem>
              <SelectItem value="growth_monthly">Growth Monthly</SelectItem>
              <SelectItem value="growth_yearly">Growth Yearly</SelectItem>
              <SelectItem value="business_monthly">Business Monthly</SelectItem>
              <SelectItem value="business_yearly">Business Yearly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="text-sm text-muted-foreground px-1">
        Showing {filteredUsers.length} of {initialUsers.length} users
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-6">User</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Campaigns</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-8 text-muted-foreground"
                >
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => {
                const daysLeft = getDaysLeft(user.current_period_end);
                const planBadge = getPlanBadge(user.plan_type);
                const isItemLoading = loadingId === user.id;

                return (
                  <TableRow
                    key={user.id}
                    className="group hover:bg-muted/50"
                  >
                    {/* User */}
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">
                            {user.business_name || "No Name"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Plan */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn("text-xs", planBadge.className)}
                      >
                        {planBadge.label}
                      </Badge>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant={
                          user.subscription_status === "active"
                            ? "default"
                            : "destructive"
                        }
                        className="text-xs"
                      >
                        {user.subscription_status}
                      </Badge>
                    </TableCell>

                    {/* Campaigns */}
                    <TableCell className="text-muted-foreground text-sm">
                      {user.campaigns?.[0]?.count ?? 0} /{" "}
                      {user.campaign_limit ?? 1}
                    </TableCell>

                    {/* Expires */}
                    <TableCell>
                      <div
                        className={cn(
                          "flex items-center gap-1.5 text-xs",
                          daysLeft <= 3 ? "text-red-500" : "text-muted-foreground"
                        )}
                      >
                        <CalendarClock className="h-3.5 w-3.5" />
                        {daysLeft === 0
                          ? "Expires Today"
                          : daysLeft > 0
                          ? `${daysLeft} days`
                          : "Expired"}
                      </div>
                    </TableCell>

                    {/* Joined */}
                    <TableCell className="text-muted-foreground text-sm">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString()
                        : "-"}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {/* Renew / Manage Subscription */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-green-500 hover:text-green-600 hover:bg-green-50"
                          onClick={() => openRenewModal(user)}
                          disabled={isItemLoading}
                          title="Manage Subscription"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </Button>

                        {/* Toggle Status */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-yellow-500 hover:text-yellow-600 hover:bg-yellow-50"
                          onClick={() =>
                            handleToggle(user.id, user.subscription_status)
                          }
                          disabled={isItemLoading}
                          title={
                            user.subscription_status === "active"
                              ? "Pause"
                              : "Resume"
                          }
                        >
                          {isItemLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : user.subscription_status === "active" ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>

                        {/* Reset Password */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-50"
                          onClick={() => openResetModal(user)}
                          disabled={isItemLoading}
                          title="Reset Password"
                        >
                          <Key className="h-4 w-4" />
                        </Button>

                        {/* Delete */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() => handleDelete(user.id)}
                          disabled={isItemLoading}
                          title="Delete User"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Password Reset Modal */}
      <Dialog open={isResetOpen} onOpenChange={handleCloseReset}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
            <DialogDescription>
              {userToReset?.business_name || userToReset?.email}
            </DialogDescription>
          </DialogHeader>

          {newPassword ? (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                New password generated. Share it with the user:
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-muted px-3 py-2 rounded text-sm font-mono">
                  {newPassword}
                </code>
                <Button variant="outline" size="icon" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              This will generate a new random password for the user. Their
              current password will stop working immediately.
            </p>
          )}

          <DialogFooter>
            {newPassword ? (
              <Button onClick={handleCloseReset}>Done</Button>
            ) : (
              <>
                <Button variant="outline" onClick={handleCloseReset}>
                  Cancel
                </Button>
                <Button
                  onClick={confirmResetPassword}
                  disabled={loadingId === userToReset?.id}
                >
                  {loadingId === userToReset?.id && (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  )}
                  Reset Password
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Renew Subscription Modal */}
      <RenewSubscriptionModal
        isOpen={isRenewOpen}
        onClose={() => {
          setIsRenewOpen(false);
          setUserToRenew(null);
        }}
        user={userToRenew}
      />
    </div>
  );
}                                                                                                                                                                   