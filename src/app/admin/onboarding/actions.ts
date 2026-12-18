// src/app/admin/onboard/actions.ts
"use server";

import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import {
  PLAN_CONFIG,
  calculateEndDate,
  requireAdminAction,
  type PlanType,
} from "@/lib/admin";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { autoRefreshToken: false, persistSession: false },
  }
);

const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  plan_type: z.enum(["trial", "starter_monthly", "starter_yearly", "growth_monthly", "growth_yearly", "business_monthly", "business_yearly"]),
  password: z.string().optional(),
});

export type CreateUserState = {
  success?: boolean;
  message?: string;
  error?: string;
  credentials?: {
    email: string;
    password: string;
  };
};

function generatePassword(length = 12): string {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  const n = charset.length;
  let retVal = "";
  for (let i = 0; i < length; ++i) {
    retVal += charset.charAt(crypto.randomInt(n));
  }
  return retVal;
}

export async function createUserAndAssignPlan(
  prevState: CreateUserState,
  formData: FormData
): Promise<CreateUserState> {
  // ── AUTH GUARD ──
  const auth = await requireAdminAction();
  if (!auth.authorized) return { success: false, error: auth.error };

  try {
    // 1. Validate
    const rawData = {
      email: formData.get("email"),
      name: formData.get("name"),
      plan_type: formData.get("plan_type"),
      password: formData.get("password") || undefined,
    };

    const validatedData = CreateUserSchema.parse(rawData);
    const password = validatedData.password || generatePassword();
    const planType = validatedData.plan_type as PlanType;

    // 2. Get plan config from centralized source
    const config = PLAN_CONFIG[planType];
    const endDate = calculateEndDate(planType);

    // 3. Create Auth user
    const { data: userData, error: userError } =
      await supabaseAdmin.auth.admin.createUser({
        email: validatedData.email,
        password: password,
        email_confirm: true,
        user_metadata: {
          full_name: validatedData.name,
        },
      });

    if (userError) throw new Error(userError.message);
    if (!userData.user) throw new Error("Failed to create user object");

    // 4. Upsert profile (handles both trigger-created and new profiles)
    const { data: existingProfile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("id", userData.user.id)
      .single();

    const profileData = {
      business_name: validatedData.name,
      plan_type: planType,
      subscription_status: "active",
      current_period_end: endDate.toISOString(),
      campaign_limit: config.campaignLimit,
      flyer_credits: config.flyerCredits,
      role: "user", // Explicit: new users are always regular users
    };

    if (existingProfile) {
      const { error: profileError } = await supabaseAdmin
        .from("profiles")
        .update(profileData)
        .eq("id", userData.user.id);

      if (profileError)
        throw new Error("Failed to update profile: " + profileError.message);
    } else {
      const { error: profileError } = await supabaseAdmin
        .from("profiles")
        .insert({ id: userData.user.id, ...profileData });

      if (profileError)
        throw new Error("Failed to insert profile: " + profileError.message);
    }

    return {
      success: true,
      message: `User created with ${config.label} plan (expires ${endDate.toLocaleDateString()})`,
      credentials: {
        email: validatedData.email,
        password: password,
      },
    };
  } catch (error: any) {
    console.error("Admin User Creation Error:", error);
    return {
      success: false,
      error: error.message || "Failed to create user",
    };
  }
}