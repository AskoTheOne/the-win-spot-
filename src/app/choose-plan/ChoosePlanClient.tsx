// src/app/choose-plan/page.tsx
"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { Check, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useLanguage } from "@/context/LanguageContext";
import { requestTrial } from "@/app/actions/trial-request";
import PricingCards from "@/components/PricingCards";

export default function ChoosePlanClient({ 
  initialPlan, 
  subscriptionStatus, 
  paymentMethod = "card" 
}: { 
  initialPlan: string, 
  subscriptionStatus: string,
  paymentMethod?: string
}) {
  const router = useRouter();
  const { t } = useLanguage();
  const [isRequesting, setIsRequesting] = useState(false);
  const isPaidPlan = initialPlan !== "none" && initialPlan !== "trial" && subscriptionStatus === "active";
  const isNewUser = initialPlan === "none" && subscriptionStatus === "inactive";
  const isPaused = !isNewUser && !isPaidPlan;

  const handleTrialRequest = async () => {
    if (isRequesting) return;
    setIsRequesting(true);

    try {
      const result = await requestTrial();

      if (!result.success) {
        toast.error(result.message || t("choose_plan_failed_request_trial"));
        return;
      }

      if (result.status === "auto_approved") {
        toast.success(result.message || t("choose_plan_trial_activated"));
        // Small delay so the toast is visible before redirect
        setTimeout(() => {
          router.push(result.redirectTo || "/dashboard");
          router.refresh();
        }, 800);
      } else if (result.status === "pending") {
        toast.info(result.message || t("choose_plan_request_received"));
      }
    } catch {
      toast.error(t("something_went_wrong"));
    } finally {
      setIsRequesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={async () => {
                const supabase = createBrowserClient(
                  process.env.NEXT_PUBLIC_SUPABASE_URL!,
                  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
                );
                await supabase.auth.signOut();
                router.push("/login");
                router.refresh();
              }}
              className="text-muted-foreground hover:text-foreground border border-border/40"
            >
              {t("logout")}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 md:py-16 max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3"
          >
            {isPaused ? t("choosePlan.paused.title") : t("choose_plan_title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto"
          >
            {isPaused ? t("choosePlan.paused.subtitle") : t("choose_plan_subtitle")}
          </motion.p>
        </div>

        {/* Trial Card + Paid Plans */}
        <div className="max-w-6xl mx-auto space-y-10">

          {/* ── Free Trial Card ── */}
          {!isPaidPlan && initialPlan !== "trial" && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-md mx-auto"
            >
              <div className="bg-card/40 backdrop-blur-sm border-2 border-dashed border-border/60 rounded-2xl flex flex-col hover:border-green-500/40 transition-all duration-500 overflow-hidden">
                <div className="p-6 flex flex-col">
                  <div className="mb-5">
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-semibold uppercase tracking-wider mb-2">
                      <Clock className="w-3 h-3" />
                      {t("choose_plan_free_badge")}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {t("choose_plan_free_title")}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {t("choose_plan_free_desc")}
                    </p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-extrabold text-foreground">
                        0 <span className="text-2xl">MAD</span>
                      </span>
                      <span className="text-muted-foreground text-sm mb-1">
                        {t("choose_plan_free_duration")}
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={handleTrialRequest}
                    disabled={isRequesting}
                    className="w-full mb-6 h-11 rounded-xl font-semibold border-2 border-green-500/30 bg-green-500/10 hover:bg-green-500/20 text-green-400 hover:text-green-300"
                    variant="outline"
                  >
                    {isRequesting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {t("choose_plan_requesting")}
                      </>
                    ) : (
                      <>
                        {t("choose_plan_request_btn")}
                        <ArrowRight className="w-4 h-4 ms-2" />
                      </>
                    )}
                  </Button>

                  <div className="border-t border-border/40 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      {t("choose_plan_includes")}
                    </p>
                    <ul className="space-y-2.5">
                      {[
                        { text: t("choose_plan_feat_1"), included: true },
                        { text: t("choose_plan_feat_2"), included: true },
                        { text: t("choose_plan_feat_3"), included: true },
                        { text: t("choose_plan_feat_4"), included: true },
                        { text: t("choose_plan_feat_5"), included: true },
                        { text: t("choose_plan_feat_6"), included: false },
                      ].map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-sm"
                        >
                          {feat.included ? (
                            <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-muted-foreground/30 flex-shrink-0" />
                          )}
                          <span
                            className={
                              feat.included
                                ? "text-foreground/80"
                                : "text-muted-foreground/50 line-through"
                            }
                          >
                            {feat.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Paid Plan Cards (with toggle) ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <PricingCards currentPlan={isPaidPlan ? initialPlan : "none"} paymentMethod={paymentMethod} />
          </motion.div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-muted-foreground mt-10">
          {t("choose_plan_footer")}
        </p>
      </main>
    </div>
  );
}