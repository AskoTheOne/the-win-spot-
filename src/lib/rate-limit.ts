// src/lib/rate-limit.ts
// Persistent rate limiter backed by Supabase
// Survives serverless cold starts (Vercel, etc.)

import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

/**
 * Check and increment rate limit for a given key.
 * Uses atomic DB function — no race conditions, persists across cold starts.
 *
 * @param bucketName  - Namespace (e.g. "login", "lead-submit", "play-page")
 * @param key         - Identifier to limit (usually IP address)
 * @param maxRequests - Max requests allowed in the window
 * @param windowMs    - Window duration in milliseconds
 *
 * @returns { allowed, retryAfterSeconds }
 */
export async function rateLimit(
  bucketName: string,
  key: string,
  maxRequests: number,
  windowMs: number
): Promise<{ allowed: boolean; retryAfterSeconds?: number }> {
  try {
    const { data, error } = await supabaseAdmin.rpc("check_rate_limit", {
      p_bucket: bucketName,
      p_key: key,
      p_max_requests: maxRequests,
      p_window_ms: windowMs,
    });

    if (error) {
      // If rate limit DB fails, fail open (allow the request)
      // Better to let a few extra requests through than block everyone
      console.error("Rate limit check failed:", error.message);
      return { allowed: true };
    }

    return {
      allowed: data.allowed,
      retryAfterSeconds: data.retryAfterSeconds || undefined,
    };
  } catch {
    // Fail open on any unexpected error
    return { allowed: true };
  }
}

/**
 * Clear rate limit for a key (e.g. after successful login)
 */
export async function clearRateLimit(
  bucketName: string,
  key: string
): Promise<void> {
  try {
    await supabaseAdmin.rpc("clear_rate_limit", {
      p_bucket: bucketName,
      p_key: key,
    });
  } catch {
    // Non-critical — don't break the flow
  }
}