// src/lib/plan-config.ts
/**
 * Plan configuration — single source of truth
 * Maps plan_type to its limits, duration, and feature flags
 */
export const PLAN_CONFIG = {
  trial: {
    label: "7-Day Free Trial",
    price: 0,
    durationDays: 7,
    campaignLimit: 1,
    flyerCredits: 0,
    canRemoveBranding: false,
    advancedAnalytics: false,
    prioritySupport: false,
    whiteLabel: false,
    dedicatedManager: false,
    phoneSupport: false,
    customBranding: true,
    socialGate: true,
    scratchCard: false,
  },
  starter_monthly: {
    label: "Starter Monthly",
    price: 249,
    durationDays: 30,
    campaignLimit: 5,
    flyerCredits: 1,
    canRemoveBranding: false,
    advancedAnalytics: false,
    prioritySupport: false,
    whiteLabel: false,
    dedicatedManager: false,
    phoneSupport: false,
    customBranding: true,
    socialGate: true,
    scratchCard: false,
  },
  starter_yearly: {
    label: "Starter Yearly",
    price: 2490,
    durationDays: 365,
    campaignLimit: 5,
    flyerCredits: 1,
    canRemoveBranding: false,
    advancedAnalytics: false,
    prioritySupport: false,
    whiteLabel: false,
    dedicatedManager: false,
    phoneSupport: false,
    customBranding: true,
    socialGate: true,
    scratchCard: false,
  },
  growth_monthly: {
    label: "Growth Monthly",
    price: 349,
    durationDays: 30,
    campaignLimit: 20,
    flyerCredits: 4,
    canRemoveBranding: true,
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabel: false,
    dedicatedManager: false,
    phoneSupport: false,
    customBranding: true,
    socialGate: true,
    scratchCard: true,
  },
  growth_yearly: {
    label: "Growth Yearly",
    price: 3490,
    durationDays: 365,
    campaignLimit: 20,
    flyerCredits: 4,
    canRemoveBranding: true,
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabel: false,
    dedicatedManager: false,
    phoneSupport: false,
    customBranding: true,
    socialGate: true,
    scratchCard: true,
  },
  business_monthly: {
    label: "Business Monthly",
    price: 449,
    durationDays: 30,
    campaignLimit: 9999,
    flyerCredits: 10,
    canRemoveBranding: true,
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabel: true,
    dedicatedManager: true,
    phoneSupport: true,
    customBranding: true,
    socialGate: true,
    scratchCard: true,
  },
  business_yearly: {
    label: "Business Yearly",
    price: 4490,
    durationDays: 365,
    campaignLimit: 9999,
    flyerCredits: 10,
    canRemoveBranding: true,
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabel: true,
    dedicatedManager: true,
    phoneSupport: true,
    customBranding: true,
    socialGate: true,
    scratchCard: true,
  },
} as const;

/**
 * Check if a plan type supports branding removal
 * Returns true for growth and business plans
 */
export function planCanRemoveBranding(planType: string | null | undefined): boolean {
  if (!planType) return false;
  const config = PLAN_CONFIG[planType as PlanType];
  return config?.canRemoveBranding ?? false;
}

export function planHasCustomBranding(planType: string | null | undefined): boolean {
  if (!planType) return false;
  const config = PLAN_CONFIG[planType as PlanType];
  return config?.customBranding ?? false;
}

export function planHasSocialGate(planType: string | null | undefined): boolean {
  if (!planType) return false;
  const config = PLAN_CONFIG[planType as PlanType];
  return config?.socialGate ?? false;
}

export function planHasScratchCard(planType: string | null | undefined): boolean {
  if (!planType) return false;
  const config = PLAN_CONFIG[planType as PlanType];
  return config?.scratchCard ?? false;
}



export type PlanType = keyof typeof PLAN_CONFIG;

/**
 * The paid plan types (excludes trial)
 */
export type PaidPlanType = Exclude<PlanType, "trial">;

/**
 * Calculate subscription end date from a plan type
 * If extending, pass the current end date to extend from there
 */
export function calculateEndDate(
  planType: PlanType,
  extendFrom?: Date
): Date {
  const config = PLAN_CONFIG[planType];
  const startDate =
    extendFrom && extendFrom > new Date() ? extendFrom : new Date();
  return new Date(
    startDate.getTime() + config.durationDays * 24 * 60 * 60 * 1000
  );
}
