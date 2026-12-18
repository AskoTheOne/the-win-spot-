// src/components/admin/RenewSubscriptionModal.tsx
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, RefreshCw, CalendarPlus, Sparkles } from "lucide-react";
import { toast } from "sonner";
import {
  renewSubscription,
  updateUserPlan,
  setSubscriptionEndDate,
  addFlyerCredits,
} from "@/app/actions/admin-subscription";
import type { AdminUser } from "@/app/actions/admin-users";

interface RenewSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: AdminUser | null;
}

type ActionMode = "renew" | "change_plan" | "custom_date" | "add_credits";

export function RenewSubscriptionModal({
  isOpen,
  onClose,
  user,
}: RenewSubscriptionModalProps) {
  const [mode, setMode] = useState<ActionMode>("renew");
  const [selectedPlan, setSelectedPlan] = useState<string>("starter_monthly");
  const [customDate, setCustomDate] = useState("");
  const [creditAmount, setCreditAmount] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  if (!user) return null;

  const handleAction = async () => {
    setIsLoading(true);
    let result: { success: boolean; message?: string; error?: string };

    switch (mode) {
      case "renew":
        result = await renewSubscription(
          user.id,
          selectedPlan as any
        );
        break;
      case "change_plan":
        result = await updateUserPlan(user.id, selectedPlan as any);
        break;
      case "custom_date":
        result = await setSubscriptionEndDate(user.id, customDate);
        break;
      case "add_credits":
        result = await addFlyerCredits(user.id, creditAmount);
        if (result.success) result.message = `Added ${creditAmount} credits`;
        break;
      default:
        result = { success: false, error: "Unknown action" };
    }

    setIsLoading(false);

    if (result.success) {
      toast.success(result.message || "Action completed");
      onClose();
    } else {
      toast.error(result.error || "Action failed");
    }
  };

  const daysLeft = user.current_period_end
    ? Math.ceil(
        (new Date(user.current_period_end).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Subscription</DialogTitle>
          <DialogDescription>
            {user.business_name || user.email}
          </DialogDescription>
        </DialogHeader>

        {/* Current Status Summary */}
        <div className="rounded-lg border p-3 space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Current Plan</span>
            <Badge variant="outline">{user.plan_type}</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status</span>
            <Badge
              variant={
                user.subscription_status === "active"
                  ? "default"
                  : "destructive"
              }
            >
              {user.subscription_status}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Expires</span>
            <span className={daysLeft <= 0 ? "text-red-500 font-medium" : ""}>
              {daysLeft > 0 ? `${daysLeft} days left` : "Expired"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Credits</span>
            <span>{user.flyer_credits ?? 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Campaign Limit</span>
            <span>{user.campaign_limit ?? 1}</span>
          </div>
        </div>

        {/* Action Mode Selector */}
        <div className="grid grid-cols-2 gap-2">
          {([
            { key: "renew", icon: RefreshCw, label: "Renew" },
            { key: "change_plan", icon: RefreshCw, label: "Change Plan" },
            { key: "custom_date", icon: CalendarPlus, label: "Custom Date" },
            { key: "add_credits", icon: Sparkles, label: "Add Credits" },
          ] as const).map(({ key, icon: Icon, label }) => (
            <Button
              key={key}
              variant={mode === key ? "default" : "outline"}
              size="sm"
              onClick={() => setMode(key)}
              className="justify-start"
            >
              <Icon className="h-3.5 w-3.5 mr-1.5" />
              {label}
            </Button>
          ))}
        </div>

        {/* Dynamic Form Content */}
        <div className="space-y-3">
          {(mode === "renew" || mode === "change_plan") && (
            <div className="space-y-2">
              <Label>
                {mode === "renew"
                  ? "Renew with Plan"
                  : "Switch to Plan"}
              </Label>
              <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="trial">
                    Trial — 7 days, 1 campaign
                  </SelectItem>
                  <SelectItem value="starter_monthly">
                    Starter Monthly — 30 days, 5 campaigns, 1 credit
                  </SelectItem>
                  <SelectItem value="starter_yearly">
                    Starter Yearly — 365 days, 5 campaigns, 1 credit
                  </SelectItem>
                  <SelectItem value="growth_monthly">
                    Growth Monthly — 30 days, 20 campaigns, 4 credits
                  </SelectItem>
                  <SelectItem value="growth_yearly">
                    Growth Yearly — 365 days, 20 campaigns, 4 credits
                  </SelectItem>
                  <SelectItem value="business_monthly">
                    Business Monthly — 30 days, unlimited, 10 credits
                  </SelectItem>
                  <SelectItem value="business_yearly">
                    Business Yearly — 365 days, unlimited, 10 credits
                  </SelectItem>
                </SelectContent>
              </Select>
              {mode === "renew" && (
                <p className="text-xs text-muted-foreground">
                  {daysLeft > 0
                    ? "Will extend from current expiration date"
                    : "Will start fresh from today"}
                </p>
              )}
              {mode === "change_plan" && (
                <p className="text-xs text-muted-foreground">
                  Updates limits and credits. Does not change end date.
                </p>
              )}
            </div>
          )}

          {mode === "custom_date" && (
            <div className="space-y-2">
              <Label>Set Expiration Date</Label>
              <Input
                type="date"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
              <p className="text-xs text-muted-foreground">
                Status will auto-set to active if date is in the future.
              </p>
            </div>
          )}

          {mode === "add_credits" && (
            <div className="space-y-2">
              <Label>Number of Credits to Add</Label>
              <Input
                type="number"
                min={1}
                max={100}
                value={creditAmount}
                onChange={(e) => setCreditAmount(parseInt(e.target.value) || 1)}
              />
              <p className="text-xs text-muted-foreground">
                Current credits: {user.flyer_credits ?? 0}. New total:{" "}
                {(user.flyer_credits ?? 0) + creditAmount}
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleAction} disabled={isLoading}>
            {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}