// src/app/checkout/CheckoutClient.tsx
"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, 
  Building, 
  Phone, 
  ArrowLeft, 
  Upload, 
  CheckCircle, 
  Loader2,
  Check,
  ChevronRight,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "sonner";
import { buildCheckoutUrl } from "@/lib/lemonsqueezy";
import { createBankTransferRequest } from "@/app/actions/bank-transfers";
import { PLAN_CONFIG, type PaidPlanType } from "@/lib/plan-config";

interface CheckoutClientProps {
  user: any;
  initialPlan: string;
  subscriptionStatus: string;
}

type CheckoutStep = "method-selection" | "bank-transfer-steps" | "upload-receipt" | "success";
type PaymentMethod = "card" | "cih" | "attijari" | "agent";

export default function CheckoutClient({ user, initialPlan, subscriptionStatus }: CheckoutClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
 
  // 1. Plan Configurations mapping
  const PLANS_DISPLAY = [
    {
      id: "starter" as const,
      name: t("checkout_plan_starter"),
      monthly: { price: 249, type: "starter_monthly" as PaidPlanType },
      yearly: { price: 2490, type: "starter_yearly" as PaidPlanType },
    },
    {
      id: "growth" as const,
      name: t("checkout_plan_standard"), // Custom Standard/Growth Plan
      monthly: { price: 349, type: "growth_monthly" as PaidPlanType },
      yearly: { price: 3490, type: "growth_yearly" as PaidPlanType },
    },
    {
      id: "business" as const,
      name: t("checkout_plan_premium"), // Custom Premium/Business Plan
      monthly: { price: 449, type: "business_monthly" as PaidPlanType },
      yearly: { price: 4490, type: "business_yearly" as PaidPlanType },
    },
  ];
 
  // Parse initial plan from URL or default
  const urlPlan = searchParams.get("plan") || "starter_monthly";
  const initialIsYearly = urlPlan.includes("yearly");
  const initialPlanId = urlPlan.includes("growth") 
    ? "growth" 
    : urlPlan.includes("business") 
    ? "business" 
    : "starter";
 
  const [selectedPlanId, setSelectedPlanId] = useState<"starter" | "growth" | "business">(initialPlanId);
  const [isYearly, setIsYearly] = useState(initialIsYearly);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  
  // Steps Control
  const [step, setStep] = useState<CheckoutStep>("method-selection");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
 
  // Generate unique motif transaction ID once.
  // 8-digit code with crypto-strong randomness — 100M possible values, so
  // birthday-collision risk only becomes meaningful past ~10k submissions.
  const [motifId] = useState(() => {
    const buf = new Uint32Array(1);
    if (typeof window !== "undefined" && window.crypto) {
      window.crypto.getRandomValues(buf);
    } else {
      buf[0] = Math.floor(Math.random() * 0xffffffff);
    }
    return (buf[0] % 90000000) + 10000000;
  });
 
  // Dynamically resolve chosen plan config
  const activePlanDisplay = PLANS_DISPLAY.find(p => p.id === selectedPlanId)!;
  const activePlanType = isYearly ? activePlanDisplay.yearly.type : activePlanDisplay.monthly.type;
  const activePlanPrice = isYearly ? activePlanDisplay.yearly.price : activePlanDisplay.monthly.price;
 
  // Supabase client for storage upload
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
 
  const handleMethodConfirm = () => {
    if (paymentMethod === "card") {
      setIsSubmitting(true);
      try {
        const checkoutUrl = buildCheckoutUrl(activePlanType, user.id, user.email ?? undefined);
        if (!checkoutUrl || checkoutUrl.includes("undefined")) {
          toast.error(t("checkout_toast_billing_err"));
          return;
        }
        window.open(checkoutUrl, "_blank");
      } catch (err) {
        toast.error(t("checkout_toast_link_failed"));
      } finally {
        setIsSubmitting(false);
      }
    } else if (paymentMethod === "agent") {
      const whatsappNumber = "212610844929"; // Admin Contact Number
      const cycleText = isYearly ? t("checkout_yearly") : t("checkout_monthly");
      const message = t("checkout_wa_message")
        .replace("{planName}", activePlanDisplay.name)
        .replace("{cycle}", cycleText)
        .replace("{price}", activePlanPrice.toString());
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
    } else {
      // bank transfer -> go to steps
      setStep("bank-transfer-steps");
    }
  };
 
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
 
    if (file.size > 5 * 1024 * 1024) {
      toast.error(t("checkout_toast_size_limit"));
      return;
    }
 
    setReceiptFile(file);
 
    // Generate quick preview if image
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setReceiptPreview(null);
    }
  };
 
  const handleReceiptUpload = async () => {
    if (!receiptFile) {
      toast.error(t("checkout_toast_select_receipt"));
      return;
    }
 
    setIsSubmitting(true);
    try {
      // 1. Upload to Supabase Storage in 'logos' bucket under 'receipts' folder
      const fileExt = receiptFile.name.split(".").pop();
      const fileName = `receipts/${user.id}/${Date.now()}-${Math.floor(Math.random() * 1000)}.${fileExt}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("logos")
        .upload(fileName, receiptFile, {
          cacheControl: "3600",
          upsert: false
        });
 
      if (uploadError) {
        throw new Error(`Storage upload failed: ${uploadError.message}`);
      }
 
      // 2. Resolve Public URL
      const { data: urlData } = supabase.storage
        .from("logos")
        .getPublicUrl(fileName);
 
      if (!urlData?.publicUrl) {
        throw new Error("Failed to get public file URL.");
      }
 
      // 3. Trigger Server Action to create the DB record
      const result = await createBankTransferRequest({
        planType: activePlanType,
        amount: activePlanPrice,
        bankName: paymentMethod === "cih" ? "CIH Bank" : "Attijari Bank",
        referenceCode: `#ID${motifId}`,
        receiptUrl: urlData.publicUrl
      });
 
      if (!result.success) {
        throw new Error(result.error || "Failed to create transfer request.");
      }
 
      toast.success(t("checkout_toast_upload_success"));
      setStep("success");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || t("something_went_wrong"));
    } finally {
      setIsSubmitting(false);
    }
  };
 
  const getBankDetails = () => {
    if (paymentMethod === "cih") {
      return {
        name: "CIH Bank",
        account: "3131975211028600",
        rib: "230 121 3131975211028600 30",
        beneficiary: "Benmoumen Youness"
      };
    } else {
      return {
        name: "Attijariwafa Bank",
        account: "001317R300401047",
        rib: "007121001317930040104791",
        beneficiary: "Benmoumen Youness"
      };
    }
  };
 
  const bankDetails = getBankDetails();
 
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => router.push("/choose-plan")}
              className="text-muted-foreground hover:text-foreground border border-border/40"
            >
              {t("ft_back")}
            </Button>
          </div>
        </div>
      </header>
 
      {/* Main Layout Grid */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl flex items-center justify-center">
        <div className="w-full grid md:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT SIDE: Plan details (Only visible on selection/steps/upload views) */}
          {step !== "success" && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="md:col-span-5 flex flex-col gap-6"
            >
              <div className="bg-card border border-border/60 rounded-3xl p-6 flex flex-col h-full justify-between shadow-xl">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight mb-4">{t("checkout_choose_plan")}</h2>
                  
                  {/* Plan list selection (interactive) */}
                  <div className="space-y-3">
                    {PLANS_DISPLAY.map((plan) => {
                      const planPrice = isYearly ? plan.yearly.price : plan.monthly.price;
                      const isSelected = selectedPlanId === plan.id;
                      return (
                        <div
                          key={plan.id}
                          onClick={() => step === "method-selection" && setSelectedPlanId(plan.id)}
                          className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                            step !== "method-selection" ? "opacity-80 pointer-events-none" : "cursor-pointer"
                          } ${
                            isSelected 
                              ? "border-purple-500 bg-purple-500/5 shadow-md ring-1 ring-purple-500/20" 
                              : "border-border/60 hover:border-purple-500/20 bg-background/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                              isSelected ? "border-purple-500 bg-purple-500" : "border-muted-foreground/30"
                            }`}>
                              {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                            </div>
                            <span className="font-semibold text-sm">{plan.name}</span>
                          </div>
                          <span className="font-bold text-sm text-foreground">
                            {planPrice} MAD
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
 
                {/* Billing Toggle (Interactive on selection only) */}
                <div className="mt-8 pt-6 border-t border-border/40">
                  <div className="flex items-center justify-between bg-muted/30 p-2.5 rounded-2xl border border-border/20">
                    <button
                      onClick={() => step === "method-selection" && setIsYearly(false)}
                      disabled={step !== "method-selection"}
                      className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
                        !isYearly 
                          ? "bg-card text-foreground shadow-sm" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t("checkout_monthly")}
                    </button>
                    <button
                      onClick={() => step === "method-selection" && setIsYearly(true)}
                      disabled={step !== "method-selection"}
                      className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                        isYearly 
                          ? "bg-card text-foreground shadow-sm" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t("checkout_yearly")}
                      <span className="bg-green-500/10 text-green-400 text-[10px] px-1.5 py-0.5 rounded-md border border-green-500/20 font-bold">
                        {t("checkout_save_17")}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
 
          {/* RIGHT SIDE: Multi-step Action Form */}
          <div className={`${step === "success" ? "md:col-span-12 max-w-xl mx-auto" : "md:col-span-7"} w-full`}>
            <div className="bg-card border border-border/60 rounded-3xl p-8 shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
              <AnimatePresence mode="wait">
                
                {/* STEP 1: Method Selection */}
                {step === "method-selection" && (
                  <motion.div
                    key="selection"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <h2 className="text-2xl font-extrabold tracking-tight">{t("checkout_select_payment")}</h2>
                      <p className="text-muted-foreground text-xs mt-1">{t("checkout_secured_info")}</p>
                    </div>
 
                    <div className="space-y-3">
                      {/* Method: Lemon Squeezy Card */}
                      <label className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                        paymentMethod === "card" 
                          ? "border-purple-500 bg-purple-500/5 ring-1 ring-purple-500/20" 
                          : "border-border/60 hover:border-purple-500/20 bg-background/40"
                      }`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment" 
                            checked={paymentMethod === "card"}
                            onChange={() => setPaymentMethod("card")}
                            className="hidden"
                          />
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            paymentMethod === "card" ? "border-purple-500 bg-purple-500" : "border-muted-foreground/30"
                          }`}>
                            {paymentMethod === "card" && <Check className="w-3 h-3 text-white stroke-[3]" />}
                          </div>
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-purple-400" />
                            <span className="font-semibold text-sm">{t("checkout_method_card")}</span>
                          </div>
                        </div>
                      </label>
 
                      {/* Method: CIH Bank */}
                      <label className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                        paymentMethod === "cih" 
                          ? "border-purple-500 bg-purple-500/5 ring-1 ring-purple-500/20" 
                          : "border-border/60 hover:border-purple-500/20 bg-background/40"
                      }`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment" 
                            checked={paymentMethod === "cih"}
                            onChange={() => setPaymentMethod("cih")}
                            className="hidden"
                          />
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            paymentMethod === "cih" ? "border-purple-500 bg-purple-500" : "border-muted-foreground/30"
                          }`}>
                            {paymentMethod === "cih" && <Check className="w-3 h-3 text-white stroke-[3]" />}
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="w-4 h-4 text-sky-400" />
                            <span className="font-semibold text-sm">{t("checkout_method_cih")}</span>
                          </div>
                        </div>
                      </label>
 
                      {/* Method: Attijari Bank */}
                      <label className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                        paymentMethod === "attijari" 
                          ? "border-purple-500 bg-purple-500/5 ring-1 ring-purple-500/20" 
                          : "border-border/60 hover:border-purple-500/20 bg-background/40"
                      }`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment" 
                            checked={paymentMethod === "attijari"}
                            onChange={() => setPaymentMethod("attijari")}
                            className="hidden"
                          />
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            paymentMethod === "attijari" ? "border-purple-500 bg-purple-500" : "border-muted-foreground/30"
                          }`}>
                            {paymentMethod === "attijari" && <Check className="w-3 h-3 text-white stroke-[3]" />}
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="w-4 h-4 text-amber-400" />
                            <span className="font-semibold text-sm">{t("checkout_method_attijari")}</span>
                          </div>
                        </div>
                      </label>
 
                      {/* Method: Call Agent (WhatsApp) */}
                      <label className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                        paymentMethod === "agent" 
                          ? "border-purple-500 bg-purple-500/5 ring-1 ring-purple-500/20" 
                          : "border-border/60 hover:border-purple-500/20 bg-background/40"
                      }`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment" 
                            checked={paymentMethod === "agent"}
                            onChange={() => setPaymentMethod("agent")}
                            className="hidden"
                          />
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                            paymentMethod === "agent" ? "border-purple-500 bg-purple-500" : "border-muted-foreground/30"
                          }`}>
                            {paymentMethod === "agent" && <Check className="w-3 h-3 text-white stroke-[3]" />}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-green-400" />
                            <span className="font-semibold text-sm">{t("checkout_method_agent")}</span>
                          </div>
                        </div>
                      </label>
                    </div>
 
                    <Button 
                      onClick={handleMethodConfirm}
                      disabled={isSubmitting}
                      className="w-full mt-6 h-12 bg-foreground text-background hover:bg-foreground/90 font-bold rounded-2xl shadow-lg transition-transform hover:scale-[1.01]"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : null}
                      {t("checkout_btn_confirm")}
                    </Button>
                  </motion.div>
                )}
 
                {/* STEP 2: Bank Transfer Steps */}
                {step === "bank-transfer-steps" && (
                  <motion.div
                    key="steps"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-6"
                  >
                    <button 
                      onClick={() => setStep("method-selection")}
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground self-start mb-2"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      {t("checkout_btn_back_methods")}
                    </button>
 
                    <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 bg-sky-500/10 rounded-full flex items-center justify-center mb-4 text-sky-400">
                        <Building className="w-10 h-10" />
                      </div>
                      <h2 className="text-xl font-bold">{t("checkout_steps_title")}</h2>
                    </div>
 
                    <div className="bg-muted/30 p-5 rounded-2xl border border-border/40 space-y-4 text-sm leading-relaxed">
                      <p className="font-medium text-foreground">
                        {t("checkout_step_open_app").split("{bankName}")[0]}
                        <span className="text-purple-400 font-bold underline">{bankDetails.name}</span>
                        {t("checkout_step_open_app").split("{bankName}")[1]}
                      </p>
                      
                      <div className="space-y-1.5">
                        <p className="font-medium text-foreground">
                          {t("checkout_step_add_beneficiary")}
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between bg-card px-3.5 py-2 rounded-xl border border-border/60">
                            <div className="flex flex-col">
                              <span className="text-[10px] text-muted-foreground uppercase font-bold">{t("checkout_acc_number")}</span>
                              <code className="text-xs font-mono font-bold text-sky-400 mt-0.5">{bankDetails.account}</code>
                            </div>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(bankDetails.account);
                                toast.success(t("checkout_toast_copied_acc"));
                              }}
                              className="text-[10px] text-purple-400 font-semibold uppercase hover:underline"
                            >
                              {t("checkout_copy")}
                            </button>
                          </div>
                          <div className="flex items-center justify-between bg-card px-3.5 py-2 rounded-xl border border-border/60">
                            <div className="flex flex-col">
                              <span className="text-[10px] text-muted-foreground uppercase font-bold">{t("checkout_full_rib")}</span>
                              <code className="text-xs font-mono font-bold text-sky-400 mt-0.5">{bankDetails.rib}</code>
                            </div>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(bankDetails.rib);
                                toast.success(t("checkout_toast_copied_rib"));
                              }}
                              className="text-[10px] text-purple-400 font-semibold uppercase hover:underline"
                            >
                              {t("checkout_copy")}
                            </button>
                          </div>
                        </div>
                      </div>
 
                      <p className="font-medium text-foreground">
                        {t("checkout_beneficiary_name")} <span className="text-purple-400 font-bold">{bankDetails.beneficiary}</span>
                      </p>
 
                      <p className="font-medium text-foreground">
                        {t("checkout_deposit_amount")} <span className="text-purple-400 font-bold">{activePlanPrice} MAD</span>
                      </p>
 
                      <div className="space-y-1">
                        <p className="font-medium text-foreground">
                          {t("checkout_motif_title")}
                        </p>
                        <div className="flex items-center justify-between bg-card px-3.5 py-2 rounded-xl border border-border/60">
                          <code className="text-xs font-mono font-bold text-purple-400">#ID{motifId}</code>
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(`#ID${motifId}`);
                              toast.success(t("checkout_toast_copied_ref"));
                            }}
                            className="text-[10px] text-purple-400 font-semibold uppercase hover:underline"
                          >
                            {t("checkout_copy")}
                          </button>
                        </div>
                        <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-1">
                          <Info className="w-3.5 h-3.5 text-amber-500" />
                          {t("checkout_motif_warning")}
                        </p>
                      </div>
                    </div>
 
                    <Button 
                      onClick={() => setStep("upload-receipt")}
                      className="w-full mt-4 h-12 bg-foreground text-background hover:bg-foreground/90 font-bold rounded-2xl shadow-lg transition-transform hover:scale-[1.01]"
                    >
                      {t("checkout_btn_done")}
                    </Button>
                  </motion.div>
                )}
 
                {/* STEP 3: Upload Receipt */}
                {step === "upload-receipt" && (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-6"
                  >
                    <button 
                      onClick={() => setStep("bank-transfer-steps")}
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground self-start mb-2"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      {t("checkout_btn_back_instructions")}
                    </button>
 
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4 text-purple-400 border border-purple-500/20">
                        <Check className="w-8 h-8 stroke-[3]" />
                      </div>
                      <h2 className="text-2xl font-extrabold tracking-tight">{t("checkout_thank_you")}</h2>
                      <p className="text-muted-foreground text-sm max-w-sm mt-1.5">
                        {t("checkout_upload_receipt_desc")}
                      </p>
                    </div>
 
                    {/* Drag & drop upload layout */}
                    <div className="relative group">
                      <input 
                        type="file" 
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="border-2 border-dashed border-border/80 group-hover:border-purple-500 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-muted/20 transition-all duration-300 text-center">
                        <Upload className="w-8 h-8 text-muted-foreground group-hover:text-purple-400 transition-colors" />
                        <div>
                          <p className="font-semibold text-sm text-foreground">
                            {receiptFile ? receiptFile.name : t("checkout_upload_receipt_title")}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {t("checkout_upload_limits")}
                          </p>
                        </div>
                      </div>
                    </div>
 
                    {/* Preview Thumbnail */}
                    {receiptPreview && (
                      <div className="mt-2 border border-border/40 p-2 rounded-xl bg-muted/10 max-h-32 overflow-hidden flex items-center justify-center">
                        <img 
                          src={receiptPreview} 
                          alt="Receipt Preview" 
                          className="max-h-28 object-contain rounded-md"
                        />
                      </div>
                    )}
 
                    <Button 
                      onClick={handleReceiptUpload}
                      disabled={!receiptFile || isSubmitting}
                      className="w-full mt-4 h-12 bg-foreground text-background hover:bg-foreground/90 font-bold rounded-2xl shadow-lg transition-transform hover:scale-[1.01] flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {t("checkout_uploading")}
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4" />
                          {t("checkout_btn_submit_receipt")}
                        </>
                      )}
                    </Button>
                  </motion.div>
                )}
 
                {/* STEP 4: Success View */}
                {step === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-6 gap-6"
                  >
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-400 border border-green-500/20 animate-bounce">
                      <CheckCircle className="w-10 h-10 stroke-[2]" />
                    </div>
 
                    <div className="space-y-2">
                      <h2 className="text-2xl font-extrabold tracking-tight">{t("checkout_success_title")}</h2>
                      <p className="text-muted-foreground text-sm max-w-sm">
                        {t("checkout_success_desc")}
                      </p>
                    </div>
 
                    <div className="bg-muted/40 p-4 rounded-xl border border-border/40 text-xs w-full max-w-sm flex flex-col gap-2 font-medium">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t("checkout_order_ref")}</span>
                        <span className="text-foreground font-mono">#ID{motifId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t("checkout_payment_method")}</span>
                        <span className="text-foreground capitalize">{paymentMethod === "cih" ? "CIH Bank" : "Attijari Bank"} {t("settings_manage_sub_desc") === "Comme vous avez payé par virement bancaire, la gestion et l'annulation de votre abonnement se font manuellement. Contactez-nous sur WhatsApp pour toute modification." ? "Transfert" : t("settings_manage_sub_desc") === "نظرًا لأنك دفعت عبر تحويل بنكي، فإن إدارة وإلغاء اشتراكك تتم يدويًا. يرجى الاتصال بنا عبر واتساب لإجراء أي تغييرات." ? "تحويل" : "Transfer"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t("checkout_amount")}</span>
                        <span className="text-foreground">{activePlanPrice} MAD</span>
                      </div>
                    </div>
 
                    <Button 
                      onClick={() => {
                        router.push("/dashboard");
                        router.refresh();
                      }}
                      className="w-full max-w-sm mt-4 h-12 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl shadow-lg transition-all"
                    >
                      {t("checkout_btn_dashboard")}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
 
        </div>
      </main>
    </div>
  );
}
