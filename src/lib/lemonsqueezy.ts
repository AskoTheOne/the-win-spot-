// src/lib/lemonsqueezy.ts
import { type PlanType, type PaidPlanType } from "./plan-config";

const STORE_SLUG = "thewinspot";

// Checkout UUID slugs for each paid plan
const CHECKOUT_SLUGS: Record<PaidPlanType, string> = {
  starter_monthly:  "b539a825-bbdb-4a20-8c93-74b7684b1e6b",
  starter_yearly:   "f9e1bdc3-3008-488d-9234-0b849b155fd8",
  growth_monthly:   "53307a6c-2e0a-4558-ba29-d6b6adb9c362",
  growth_yearly:    "f7faa7de-f78b-44b3-898e-c24b05acd324",
  business_monthly: "d3896c85-a55a-4b4e-b4b0-80e1e8ee4813",
  business_yearly:  "9bd88d6a-1cb2-42b3-ab5f-682f079c3f77",
};

// Variant ID → Plan Type mapping (for webhook resolution)
export const VARIANT_TO_PLAN: Record<string, PlanType> = {
  "1664138": "starter_monthly",
  "1664140": "starter_yearly",
  "1664141": "growth_monthly",
  "1664143": "growth_yearly",
  "1664145": "business_monthly",
  "1664146": "business_yearly",
  // Legacy variants mapping backwards
  "1632005": "starter_monthly", // was monthly
  "1632008": "growth_monthly",  // was six_month
  "1632012": "business_yearly", // was yearly
};

export const PLAN_TO_VARIANT: Record<PaidPlanType, string> = {
  starter_monthly: "1664138",
  starter_yearly: "1664140",
  growth_monthly: "1664141",
  growth_yearly: "1664143",
  business_monthly: "1664145",
  business_yearly: "1664146",
};

export function buildCheckoutUrl(
  planType: PaidPlanType,
  userId: string,
  userEmail?: string
): string {
  const slug = CHECKOUT_SLUGS[planType];
  const base = `https://${STORE_SLUG}.lemonsqueezy.com/checkout/buy/${slug}`;

  const params = new URLSearchParams();
  params.set("checkout[custom][user_id]", userId);
  if (userEmail) params.set("checkout[email]", userEmail);

  return `${base}?${params.toString()}`;
}

export function variantToPlan(variantId: string | number): PlanType | undefined {
  return VARIANT_TO_PLAN[String(variantId)];
}