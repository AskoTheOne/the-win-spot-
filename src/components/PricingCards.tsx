"use client";

import { useState } from "react";
import { X, Zap, Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { switchPlan } from "@/app/actions/switch-plan";
import { PaidPlanType } from "@/lib/plan-config";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const CheckoutButton = dynamic(() => import("@/components/CheckoutButton"), {
  ssr: false,
  loading: () => <div className="w-full h-11 bg-muted rounded-xl animate-pulse" />,
});

type BillingCycle = "monthly" | "yearly";

interface PlanFeature {
  text: string;
  included: boolean;
  comingSoon?: boolean;
}

interface Plan {
  name: string;
  tier: number;
  desc: string;
  badge?: string;
  monthly: { price: number; planType: PaidPlanType };
  yearly: { price: number; planType: PaidPlanType; perMonth: number };
  features: PlanFeature[];
}

export default function PricingCards({ 
  currentPlan = "none",
  paymentMethod = "card"
}: { 
  currentPlan?: string;
  paymentMethod?: string;
}) {
  const { t } = useLanguage();
  const router = useRouter();

  const PLANS: Plan[] = [
    {
      name: t("plan_starter"),
      tier: 1,
      desc: t("plan_starter_desc"),
      monthly: { price: 249, planType: "starter_monthly" },
      yearly: { price: 2490, planType: "starter_yearly", perMonth: 207 },
      features: [
        { text: t("plan_feat_active_5"), included: true },
        { text: t("plan_feat_qr"), included: true },
        { text: t("plan_feat_analytics_basic"), included: true },
        { text: t("plan_feat_social_gate"), included: true },
        { text: t("plan_feat_branding"), included: true },
        { text: t("plan_feat_credits_1"), included: true },
      ],
    },
    {
      name: t("plan_growth"),
      tier: 2,
      desc: t("plan_growth_desc"),
      badge: t("plan_badge_popular"),
      monthly: { price: 349, planType: "growth_monthly" },
      yearly: { price: 3490, planType: "growth_yearly", perMonth: 290 },
      features: [
        { text: t("plan_feat_active_20"), included: true },
        { text: t("plan_feat_remove_brand"), included: true },
        { text: t("plan_feat_analytics_adv"), included: true },
        { text: t("plan_feat_analytics_camp"), included: true },
        { text: t("plan_feat_credits_4"), included: true },
      ],
    },
    {
      name: t("plan_business"),
      tier: 3,
      desc: t("plan_business_desc"),
      monthly: { price: 449, planType: "business_monthly" },
      yearly: { price: 4490, planType: "business_yearly", perMonth: 374 },
      features: [
        { text: t("plan_feat_active_unlimited"), included: true },
        { text: t("plan_feat_white_label"), included: true },
        { text: t("plan_feat_success_mgr"), included: true },
        { text: t("plan_feat_support_wa"), included: true },
        { text: t("plan_feat_credits_10"), included: true },
      ],
    },
  ];

  const isPaidPlan = currentPlan !== "none" && currentPlan !== "trial";
  const initialBilling = isPaidPlan ? (currentPlan.includes("yearly") ? "yearly" : "monthly") : "monthly";
  const [billing, setBilling] = useState<BillingCycle>(initialBilling);
  const [isSwitching, setIsSwitching] = useState<string | null>(null);

  const [downgradeTarget, setDowngradeTarget] = useState<{ planName: string; planType: PaidPlanType; features: PlanFeature[] } | null>(null);

  const currentTier = isPaidPlan
    ? currentPlan.includes("starter") ? 1 : currentPlan.includes("growth") ? 2 : 3
    : 0;

  const handlePlanSwitch = async (newPlanType: PaidPlanType) => {
    setIsSwitching(newPlanType);
    const result = await switchPlan(newPlanType);
    if (result.success) {
      const isBankTransfer = (result as { isBankTransfer?: boolean }).isBankTransfer;
      const isScheduled = (result as { isScheduled?: boolean }).isScheduled;
      const message = (result as { message?: string }).message;
      
      if (isBankTransfer) {
        toast.success(t("pricing_toast_bank_transfer_switch"), {
          duration: 6000
        });
      } else if (isScheduled) {
        toast.success(t("pricing_toast_scheduled_switch"), {
          duration: 6000
        });
      } else {
        toast.success(t("pricing_toast_success"));
      }
      router.push("/dashboard");
      router.refresh();
    } else {
      toast.error(result.error || t("pricing_toast_error"));
    }
    setIsSwitching(null);
    setDowngradeTarget(null);
  };

  return (
    <div>
      {/* Downgrade Confirmation Dialog */}
      <Dialog open={!!downgradeTarget} onOpenChange={(open) => !open && setDowngradeTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("pricing_downgrade_title")}</DialogTitle>
            <DialogDescription>
              {t("pricing_downgrade_desc_part1")}{downgradeTarget?.planName}{t("pricing_downgrade_desc_part2")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDowngradeTarget(null)} disabled={!!isSwitching}>
              {t("pricing_downgrade_cancel")}
            </Button>
            <Button
              variant="destructive"
              onClick={() => downgradeTarget && handlePlanSwitch(downgradeTarget.planType)}
              disabled={!!isSwitching}
            >
              {isSwitching ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {t("pricing_downgrade_confirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Billing Toggle */}
      {!isPaidPlan && (
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="inline-flex items-center rounded-full border border-border/60 bg-card/60 p-1">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                billing === "monthly"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("pricing_monthly")}
            </button>
            <button
              onClick={() => setBilling("yearly")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                billing === "yearly"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("pricing_yearly")}
            </button>
          </div>
          {billing === "yearly" && (
            <span className="text-xs font-semibold text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full border border-green-500/20 animate-in fade-in slide-in-from-left-2 duration-300">
              {t("pricing_save_17")}
            </span>
          )}
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
        {PLANS.map((plan, idx) => {
          const isGrowth = idx === 1;
          const cycle = plan[billing];
          const isYearly = billing === "yearly";

          return (
            <div key={plan.name} className={`group ${isGrowth ? "relative" : ""}`}>
              {/* Glow for Growth */}
              {isGrowth && (
                <div className="absolute -inset-[1px] bg-gradient-to-b from-purple-500 via-blue-500 to-purple-500 rounded-2xl opacity-60 blur-[1px]" />
              )}

              <div
                className={`${
                  isGrowth
                    ? "relative bg-card border border-purple-500/40 shadow-[0_20px_50px_rgba(147,51,234,0.15)] dark:shadow-[0_20px_50px_rgba(147,51,234,0.3)] hover:-translate-y-1.5 hover:scale-[1.01] hover:shadow-[0_30px_60px_rgba(147,51,234,0.22)]"
                    : "bg-card/60 backdrop-blur-sm landing-card hover:-translate-y-1.5 hover:scale-[1.01]"
                } rounded-2xl h-full flex flex-col overflow-hidden transition-all duration-500`}
              >
                {/* Badge */}
                {isPaidPlan && plan.tier === currentTier ? (
                  <div className="bg-muted text-muted-foreground text-center py-2.5 text-xs font-bold uppercase tracking-widest shadow-lg flex items-center justify-center gap-1.5">
                    {t("pricing_current_plan")}
                  </div>
                ) : isGrowth ? (
                  <div className="bg-gradient-to-r from-purple-600 to-violet-500 text-white text-center py-2.5 text-xs font-bold uppercase tracking-widest shadow-lg shadow-purple-500/30 flex items-center justify-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    {plan.badge}
                  </div>
                ) : null}

                <div className="p-7 flex-1 flex flex-col">
                  {/* Header */}
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-foreground mb-1">{plan.name}</h3>
                    <p className="text-xs text-muted-foreground">{plan.desc}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-2">
                    <div className="flex items-end gap-1">
                      <span className={`${isGrowth ? "text-5xl" : "text-4xl"} font-extrabold text-foreground`}>
                        {isYearly && "perMonth" in cycle
                          ? <>{cycle.perMonth} <span className="text-2xl">MAD</span></>
                          : <>{cycle.price.toLocaleString()} <span className="text-2xl">MAD</span></>}
                      </span>
                      <span className="text-muted-foreground text-sm mb-1.5">
                        / {t("pricing_monthly").toLowerCase()}
                      </span>
                    </div>
                  </div>

                  {/* Billed-as sub-text for yearly */}
                  {isYearly ? (
                    <div className="flex items-center gap-2 mb-6">
                      <span className="text-sm text-muted-foreground">
                        {t("pricing_billed_as")}{cycle.price.toLocaleString()}{t("pricing_per_year")}
                      </span>
                      <span className="text-xs font-semibold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                        {t("pricing_save_17")}
                      </span>
                    </div>
                  ) : (
                    <div className="mb-6" />
                  )}

                  {/* CTA */}
                  {isPaidPlan ? (
                    plan.tier === currentTier ? (
                      <Button disabled className="w-full mb-7 h-11 font-semibold rounded-xl bg-muted text-muted-foreground">
                        {t("pricing_current_plan")}
                      </Button>
                    ) : plan.tier > currentTier ? (
                      <Button
                        disabled={!!isSwitching}
                        onClick={() => handlePlanSwitch(cycle.planType)}
                        className="w-full mb-7 h-11 font-bold rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white cta-glow"
                      >
                        {isSwitching === cycle.planType ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                        {t("pricing_upgrade")}{plan.name}
                      </Button>
                    ) : (
                      <Button
                        disabled={!!isSwitching}
                        onClick={() => setDowngradeTarget({ planName: plan.name, planType: cycle.planType, features: plan.features })}
                        variant="outline"
                        className="w-full mb-7 h-11 font-semibold rounded-xl border-2 hover:bg-muted/50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ease-out"
                      >
                        {t("pricing_downgrade")}{plan.name}
                      </Button>
                    )
                  ) : (
                    <CheckoutButton
                      planType={cycle.planType}
                      className={`w-full mb-7 ${
                        isGrowth
                          ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white h-12 font-bold text-base cta-glow"
                          : "bg-secondary hover:bg-secondary/80 text-secondary-foreground h-11 font-semibold hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ease-out"
                      } rounded-xl`}
                    >
                      {isGrowth ? t("pricing_choose_growth") : `${t("pricing_get_plan")}${plan.name}`}
                    </CheckoutButton>
                  )}

                  {isPaidPlan && plan.tier !== currentTier && paymentMethod === "bank_transfer" && (
                    <p className="text-[10px] text-muted-foreground text-center -mt-5 mb-5 font-medium">
                      {t("pricing_save_17") === "Économisez 17%" 
                        ? "* Virement bancaire : mise à jour directe. Contactez le support pour proration."
                        : t("pricing_save_17") === "وفر 17%"
                        ? "* تحويل بنكي: تحديث مباشر. اتصل بالدعم للتسوية."
                        : "* Bank transfer: direct update. Contact support for proration."}
                    </p>
                  )}

                  {/* Features */}
                  <div className={`border-t ${isGrowth ? "border-purple-500/20" : "border-border/40"} pt-6 flex-1`}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                      {idx === 0 ? t("pricing_includes") : idx === 1 ? t("pricing_everything_starter") : t("pricing_everything_growth")}
                    </p>
                    <ul className="space-y-3.5">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-sm">
                          {feat.included ? (
                            <svg className="w-4 h-4 text-green-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <X className="w-4 h-4 text-muted-foreground/30 flex-shrink-0" />
                          )}
                          <span className={feat.included ? "text-foreground/80" : "text-muted-foreground/40 line-through"}>
                            {feat.text}
                          </span>
                          {feat.comingSoon && (
                            <span className="text-[10px] font-semibold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded ms-auto flex-shrink-0">
                              🔒 {t("pricing_soon")}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
