"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Palette, Rocket, Zap } from "lucide-react";
import { completeOnboarding } from "@/app/actions/complete-onboarding";
import { useLanguage } from "@/context/LanguageContext";

interface OnboardingModalProps {
  show: boolean;
  onComplete: () => void;
}

const STEPS = [
  {
    id: 1,
    icon: Sparkles,
    titleKey: "ob_step1_title" as const,
    textKey: "ob_step1_text" as const,
    buttonTextKey: "ob_step1_btn" as const,
  },
  {
    id: 2,
    icon: Palette,
    titleKey: "ob_step2_title" as const,
    textKey: "ob_step2_text" as const,
    buttonTextKey: "ob_next" as const,
  },
  {
    id: 3,
    icon: Rocket,
    titleKey: "ob_step3_title" as const,
    textKey: "ob_step3_text" as const,
    buttonTextKey: "ob_next" as const,
  },
  {
    id: 4,
    icon: Zap,
    titleKey: "ob_step4_title" as const,
    textKey: "ob_step4_text" as const,
    buttonTextKey: "ob_start_winning" as const,
  },
];

export default function OnboardingModal({ show, onComplete }: OnboardingModalProps) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  if (!show) return null;

  const handleNext = async () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      await finishOnboarding();
    }
  };

  const handleSkip = async () => {
    await finishOnboarding();
  };

  const finishOnboarding = async () => {
    setIsFinishing(true);
    try {
      await completeOnboarding();
    } catch (e) {
      console.error(e);
    } finally {
      setIsFinishing(false);
      onComplete();
    }
  };

  const step = STEPS[currentStep];
  const Icon = step.icon;
  const progressPercent = ((currentStep + 1) / STEPS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Full-screen dark overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Animated gradient blob */}
      <motion.div
        className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full bg-purple-600/30 blur-[100px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "easeInOut",
        }}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Skip button (only shown on steps 1-3) */}
        {currentStep < STEPS.length - 1 && (
          <button
            onClick={handleSkip}
            className="absolute top-4 right-6 z-20 text-sm font-medium text-white/30 hover:text-white/60 transition-colors"
          >
            {t("ob_skip")}
          </button>
        )}

        {/* Content Area */}
        <div className="flex-1 p-8 pt-12 min-h-[320px] flex flex-col justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-col items-center text-center space-y-6 w-full absolute inset-0 p-8 pt-12 justify-center"
            >
              {/* Glowing Icon */}
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full" />
                <div className="relative bg-purple-500/20 ring-1 ring-purple-500/40 shadow-lg shadow-purple-500/20 w-20 h-20 rounded-full flex items-center justify-center">
                  <Icon className="w-10 h-10 text-purple-400" />
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white tracking-tight">{t(step.titleKey)}</h3>
                <p className="text-sm text-white/60 leading-relaxed max-w-[280px] mx-auto">
                  {t(step.textKey)}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        <div className="p-8 pt-0 space-y-6 relative z-10">
          <button
            onClick={handleNext}
            disabled={isFinishing}
            className="w-full bg-gradient-to-r from-purple-600 to-violet-500 rounded-2xl py-3.5 font-bold text-white shadow-lg shadow-purple-500/30 hover:from-purple-500 hover:to-violet-400 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isFinishing ? t("ob_saving") : t(step.buttonTextKey)}
          </button>

          {/* Progress Bar */}
          <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
