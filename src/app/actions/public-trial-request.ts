// src/app/actions/public-trial-request.ts
"use server";

import { createClient as createAdminClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { sanitizeText } from "@/lib/sanitize";

const supabaseAdmin = createAdminClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

// Rate limit: 3 attempts per IP per hour
const TRIAL_MAX = 3;
const TRIAL_WINDOW = 60 * 60 * 1000;

const PublicTrialRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is too short").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Invalid phone number"),
  businessName: z.string().trim().max(150).optional().default(""),
  city: z.string().trim().max(100).optional().default(""),
  businessType: z.string().trim().max(100).optional().default(""),
  challenges: z.array(z.string().trim().max(200)).max(20).optional().default([]),
});

export interface PublicTrialRequestResult {
  success: boolean;
  status: "pending" | "error";
  message?: string;
}

export async function submitPublicTrialRequest(formData: {
  fullName: string;
  phone: string;
  businessName: string;
  city: string;
  businessType: string;
  challenges: string[];
}): Promise<PublicTrialRequestResult> {
  try {
    // 1. Rate limit by IP
    const headersList = await headers();
    const ip =
      headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      headersList.get("x-real-ip") ||
      "unknown";

    const limit = await rateLimit("public-trial-request", ip, TRIAL_MAX, TRIAL_WINDOW);
    if (!limit.allowed) {
      return {
        success: false,
        status: "error",
        message: `Too many attempts. Try again later.`,
      };
    }

    // 2. Validate + sanitize
    const parsed = PublicTrialRequestSchema.safeParse(formData);
    if (!parsed.success) {
      return {
        success: false,
        status: "error",
        message: parsed.error.issues[0]?.message ?? "Invalid input.",
      };
    }
    const data = parsed.data;

    // 3. Insert into database
    const { error: insertError } = await supabaseAdmin
      .from("trial_requests")
      .insert({
        full_name: sanitizeText(data.fullName),
        phone: data.phone,
        business_name: sanitizeText(data.businessName),
        city: sanitizeText(data.city),
        business_type: sanitizeText(data.businessType),
        challenges: data.challenges.map((c) => sanitizeText(c)),
        status: "pending",
      });

    if (insertError) {
      console.error("[Public Trial Request] Insert failed:", insertError);
      return {
        success: false,
        status: "error",
        message: "Failed to submit request. Please try again.",
      };
    }

    return {
      success: true,
      status: "pending",
    };
  } catch (error) {
    console.error("[Public Trial Request] Unexpected error:", error);
    return {
      success: false,
      status: "error",
      message: "An unexpected error occurred.",
    };
  }
}
