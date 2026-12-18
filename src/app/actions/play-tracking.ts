// src/app/actions/play-tracking.ts
"use server";

import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

// ── Helpers ──────────────────────────────────────────────────────

async function getClientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Generate a session fingerprint from request headers.
 * Not cryptographically strong, but combined with IP it makes
 * casual cheating much harder than localStorage alone.
 */
async function getFingerprint(): Promise<string> {
  const h = await headers();
  const parts = [
    h.get("user-agent") || "",
    h.get("accept-language") || "",
    h.get("sec-ch-ua") || "",
    h.get("sec-ch-ua-platform") || "",
  ];
  // Simple hash — good enough for play dedup
  let hash = 0;
  const str = parts.join("|");
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32-bit int
  }
  return Math.abs(hash).toString(36);
}

// ── Check if this visitor can play ───────────────────────────────

export interface PlayEligibility {
  canPlay: boolean;
  reason?: "already_played" | "already_won" | "rate_limited" | "campaign_invalid";
  existingCode?: string; // If they already won, return their code
}

export async function checkPlayEligibility(
  campaignId: string,
  clientFingerprint?: string // Optional client-side fingerprint for extra signal
): Promise<PlayEligibility> {
  // Rate limit the check itself (30 checks per IP per 10 min)
  const ip = await getClientIp();
  const limit = await rateLimit("play-check", ip, 30, 10 * 60 * 1000);
  if (!limit.allowed) {
    return { canPlay: false, reason: "rate_limited" };
  }

  if (!campaignId || typeof campaignId !== "string") {
    return { canPlay: false, reason: "campaign_invalid" };
  }

  // Build the session identifier: IP + server fingerprint + optional client fingerprint
  // This creates a unique-ish ID per device/browser, not per IP alone
  const serverFp = await getFingerprint();
  const sessionId = clientFingerprint
    ? `${ip}:${serverFp}:${clientFingerprint}`
    : `${ip}:${serverFp}`;

  try {
    // Check if this specific session already has a play record for this campaign
    // This catches: same device, same browser, same network
    // This does NOT block: different device on the same WiFi (which is correct —
    // multiple customers at a café should each be able to play)
    const { data: existingPlay } = await supabaseAdmin
      .from("plays")
      .select("id, outcome, prize_id")
      .eq("campaign_id", campaignId)
      .eq("session_id", sessionId)
      .limit(1)
      .maybeSingle();

    if (existingPlay) {
      // They already played — check if they won
      if (existingPlay.outcome === "won" && existingPlay.prize_id) {
        // Find their redemption code from leads
        const { data: lead } = await supabaseAdmin
          .from("leads")
          .select("redemption_code")
          .eq("campaign_id", campaignId)
          .eq("redemption_code", existingPlay.prize_id)
          .limit(1)
          .maybeSingle();

        return {
          canPlay: false,
          reason: "already_won",
          existingCode: lead?.redemption_code || undefined,
        };
      }

      return { canPlay: false, reason: "already_played" };
    }

    // NOTE: We intentionally do NOT block by IP alone.
    // Multiple customers at the same location (café, gym, barber) share a WiFi IP.
    // Blocking by IP would prevent legitimate different customers from playing.
    // The phone-based duplicate check in submitLead() is the real anti-abuse layer
    // (same phone can't win twice per campaign).

    return { canPlay: true };
  } catch (error) {
    console.error("Play eligibility check error:", error);
    // Fail open — don't block players due to server errors
    return { canPlay: true };
  }
}

// ── Record a play ────────────────────────────────────────────────

export interface RecordPlayResult {
  success: boolean;
  error?: string;
}

export async function recordPlay(
  campaignId: string,
  outcome: "won" | "lost",
  redemptionCode?: string | null,
  clientFingerprint?: string
): Promise<RecordPlayResult> {
  const ip = await getClientIp();

  // Rate limit (10 records per IP per 10 min — generous, covers retries)
  const limit = await rateLimit("play-record", ip, 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return { success: false, error: "Too many requests" };
  }

  if (!campaignId || typeof campaignId !== "string") {
    return { success: false, error: "Invalid campaign" };
  }

  const serverFp = await getFingerprint();
  const sessionId = clientFingerprint
    ? `${ip}:${serverFp}:${clientFingerprint}`
    : `${ip}:${serverFp}`;

  try {
    // Prevent duplicate recording
    const { data: existing } = await supabaseAdmin
      .from("plays")
      .select("id")
      .eq("campaign_id", campaignId)
      .eq("session_id", sessionId)
      .limit(1)
      .maybeSingle();

    if (existing) {
      // Already recorded — not an error, just idempotent
      return { success: true };
    }

    const { error } = await supabaseAdmin.from("plays").insert({
      campaign_id: campaignId,
      session_id: sessionId,
      outcome: outcome,
      prize_id: redemptionCode || null,
    });

    if (error) {
      console.error("Record play error:", error);
      return { success: false, error: "Failed to record play" };
    }

    return { success: true };
  } catch (error) {
    console.error("Record play exception:", error);
    return { success: false, error: "Server error" };
  }
}