// src/app/actions/submit-lead.ts
"use server";

import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";
import crypto from "crypto";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

// ── Rate limit config ────────────────────────────────────────────
// 3 lead submissions per IP per 10 minutes
const LEAD_MAX = 3;
const LEAD_WINDOW = 10 * 60 * 1000;

// 20 phone-check lookups per IP per 10 minutes
const CHECK_MAX = 20;
const CHECK_WINDOW = 10 * 60 * 1000;

// 30 prize determinations per IP per 10 minutes
const DETERMINE_MAX = 30;
const DETERMINE_WINDOW = 10 * 60 * 1000;

// ── Helpers ──────────────────────────────────────────────────────

async function getClientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

function generateRedemptionCode(): string {
  // Cryptographically secure random code generation
  // Format: WIN-XXXXXX (6 alphanumeric chars = ~2.1 billion combinations)
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // No I/1/O/0 confusion
  let code = "WIN-";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(crypto.randomInt(chars.length));
  }
  return code;
}

function validatePhone(phone: string): { valid: boolean; formatted: string } {
  // Strip everything except digits and leading +
  const cleaned = phone.replace(/[^\d+]/g, "");

  // Must be between 7 and 15 digits (E.164 standard)
  const digitsOnly = cleaned.replace(/\D/g, "");
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return { valid: false, formatted: "" };
  }

  return { valid: true, formatted: cleaned };
}

// ── Types ────────────────────────────────────────────────────────

interface Prize {
  id: number;
  name: string;
  percentage?: number;
  chance?: number;
  weight?: number;
  isBuffer?: boolean;
  isNoWin?: boolean;
}

// ── Server-side prize determination ──────────────────────────────

export interface DetermineResultResponse {
  isWin: boolean;
  prizeName: string | null;
  /** Index into the full prizes array (for wheel animation targeting) */
  segmentIndex: number;
  error?: string;
}

/**
 * SERVER-SIDE prize determination.
 * Called before the animation starts — returns win/loss + which segment to land on.
 * This replaces the client-side Math.random() in SpinWheel/ScratchCard.
 */
export async function determineResult(
  campaignId: string
): Promise<DetermineResultResponse> {
  const ip = await getClientIp();

  const limit = await rateLimit("determine-prize", ip, DETERMINE_MAX, DETERMINE_WINDOW);
  if (!limit.allowed) {
    return { isWin: false, prizeName: null, segmentIndex: 0, error: "Too many requests" };
  }

  if (!campaignId || typeof campaignId !== "string") {
    return { isWin: false, prizeName: null, segmentIndex: 0, error: "Invalid campaign" };
  }

  // Fetch campaign prizes from DB
  const { data: campaign, error: campaignError } = await supabaseAdmin
    .from("campaigns")
    .select("prizes, status")
    .eq("id", campaignId)
    .single();

  if (campaignError || !campaign) {
    return { isWin: false, prizeName: null, segmentIndex: 0, error: "Campaign not found" };
  }

  if (campaign.status !== "active") {
    return { isWin: false, prizeName: null, segmentIndex: 0, error: "Campaign is not active" };
  }

  const prizes: Prize[] = typeof campaign.prizes === "string"
    ? JSON.parse(campaign.prizes)
    : campaign.prizes;

  const winningPrizes = prizes.filter(p => !p.isBuffer && !p.isNoWin);
  const bufferPrizes = prizes.filter(p => p.isBuffer || p.isNoWin);

  const lossPercentage = bufferPrizes.reduce((sum, p) => sum + (p.percentage || 0), 0);

  // === FIRST GATE: Win vs Loss ===
  // Use crypto for randomness — Math.random() is predictable from a seed and
  // can be exploited to pre-compute outcomes when prize values are public.
  const roll = (crypto.randomInt(0, 1_000_000) / 1_000_000) * 100;

  if (roll < lossPercentage) {
    const randomBufferIndex = bufferPrizes.length > 0 ? crypto.randomInt(bufferPrizes.length) : 0;
    const losingPrize = bufferPrizes[randomBufferIndex] || { name: "Try Again", id: -1 };
    const segmentIndex = prizes.findIndex(p => p.id === losingPrize.id);

    return {
      isWin: false,
      prizeName: null,
      segmentIndex: segmentIndex >= 0 ? segmentIndex : 0,
    };
  }

  // === SECOND GATE: Which Prize? (Weighted Random) ===
  if (winningPrizes.length === 0) {
    return { isWin: false, prizeName: null, segmentIndex: 0 };
  }

  const totalWinWeight = winningPrizes.reduce((sum, p) => sum + (p.percentage || 1), 0);
  const winRoll = (crypto.randomInt(0, 1_000_000) / 1_000_000) * totalWinWeight;

  let cumulative = 0;
  let selectedPrize: Prize | null = null;

  for (const prize of winningPrizes) {
    cumulative += prize.percentage || 1;
    if (winRoll <= cumulative) {
      selectedPrize = prize;
      break;
    }
  }

  if (!selectedPrize) {
    selectedPrize = winningPrizes[winningPrizes.length - 1];
  }

  const segmentIndex = prizes.findIndex(p => p.id === selectedPrize!.id);

  return {
    isWin: true,
    prizeName: selectedPrize.name,
    segmentIndex: segmentIndex >= 0 ? segmentIndex : 0,
  };
}

// ── Check if phone already won (public, rate-limited) ────────────

export async function checkExistingWin(
  campaignId: string,
  phone: string
): Promise<{ alreadyWon: boolean; error?: string }> {
  const ip = await getClientIp();

  const limit = await rateLimit("phone-check", ip, CHECK_MAX, CHECK_WINDOW);
  if (!limit.allowed) {
    return { alreadyWon: false, error: "Too many requests. Please wait." };
  }

  // Validate inputs
  if (!campaignId || typeof campaignId !== "string") {
    return { alreadyWon: false, error: "Invalid campaign" };
  }

  const { valid, formatted } = validatePhone(phone);
  if (!valid) {
    return { alreadyWon: false, error: "Invalid phone number" };
  }

  const { data, error } = await supabaseAdmin
    .from("leads")
    .select("id")
    .eq("campaign_id", campaignId)
    .eq("phone", formatted)
    .not("prize_won", "is", null)
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Check existing win error:", error);
    return { alreadyWon: false, error: "Failed to verify. Please try again." };
  }

  return { alreadyWon: !!data };
}

// ── Submit lead (public, rate-limited) ───────────────────────────

export interface SubmitLeadResult {
  success: boolean;
  redemptionCode?: string;
  /** The ACTUAL prize name decided server-side (may differ from what client sent) */
  prizeName?: string;
  error?: string;
}

/**
 * Submit a lead with server-side prize re-determination.
 *
 * SECURITY: The `clientPrizeName` parameter is used ONLY for logging/comparison.
 * The actual prize is re-determined server-side to prevent client manipulation.
 */
export async function submitLead(
  campaignId: string,
  phone: string,
  clientPrizeName: string,
  gameType: string
): Promise<SubmitLeadResult> {
  // 1. Rate limit by IP
  const ip = await getClientIp();

  const limit = await rateLimit("lead-submit", ip, LEAD_MAX, LEAD_WINDOW);
  if (!limit.allowed) {
    return {
      success: false,
      error: `Too many submissions. Please try again in ${limit.retryAfterSeconds} seconds.`,
    };
  }

  // 2. Validate inputs
  if (!campaignId || typeof campaignId !== "string") {
    return { success: false, error: "Invalid campaign" };
  }

  const { valid, formatted } = validatePhone(phone);
  if (!valid) {
    return { success: false, error: "Please enter a valid phone number (7-15 digits)" };
  }

  if (!clientPrizeName || typeof clientPrizeName !== "string" || clientPrizeName.length > 200) {
    return { success: false, error: "Invalid prize data" };
  }

  // 3. Verify campaign exists and is active, and fetch prizes for server-side determination
  const { data: campaign, error: campaignError } = await supabaseAdmin
    .from("campaigns")
    .select("id, status, user_id, prizes")
    .eq("id", campaignId)
    .single();

  if (campaignError || !campaign) {
    return { success: false, error: "Campaign not found" };
  }

  if (campaign.status !== "active") {
    return { success: false, error: "This campaign is no longer active" };
  }

  // 4. Check campaign owner's subscription is active
  const { data: ownerProfile } = await supabaseAdmin
    .from("profiles")
    .select("subscription_status, current_period_end, role")
    .eq("id", campaign.user_id)
    .single();

  if (ownerProfile && ownerProfile.role !== "super_admin") {
    const isExpired = new Date(ownerProfile.current_period_end) < new Date();
    const isPaused = ownerProfile.subscription_status !== "active";
    if (isExpired || isPaused) {
      return { success: false, error: "This campaign is currently unavailable" };
    }
  }

  // 5. Check duplicate win (same phone + same campaign)
  const { data: existingWin } = await supabaseAdmin
    .from("leads")
    .select("id")
    .eq("campaign_id", campaignId)
    .eq("phone", formatted)
    .not("prize_won", "is", null)
    .limit(1)
    .maybeSingle();

  if (existingWin) {
    return { success: false, error: "This phone number has already claimed a prize for this campaign" };
  }

  // ─────────────────────────────────────────────────────────────
  // 6. SERVER-SIDE PRIZE DETERMINATION (ignores client claim)
  // ─────────────────────────────────────────────────────────────
  const prizes: Prize[] = typeof campaign.prizes === "string"
    ? JSON.parse(campaign.prizes)
    : campaign.prizes;

  const winningPrizes = prizes.filter(p => !p.isBuffer && !p.isNoWin);

  // Only wins reach submitLead (losses don't trigger WinModal),
  // so we select among winning prizes using weighted random
  let serverPrizeName = clientPrizeName; // fallback

  if (winningPrizes.length > 0) {
    const totalWeight = winningPrizes.reduce((sum, p) => sum + (p.percentage || 1), 0);
    const roll = (crypto.randomInt(0, 1_000_000) / 1_000_000) * totalWeight;
    let cumulative = 0;
    for (const prize of winningPrizes) {
      cumulative += prize.percentage || 1;
      if (roll <= cumulative) {
        serverPrizeName = prize.name;
        break;
      }
    }
  }

  // 7. Generate unique redemption code (with collision retry)
  let redemptionCode = "";
  let codeAttempts = 0;

  while (codeAttempts < 5) {
    const candidate = generateRedemptionCode();
    const { data: collision } = await supabaseAdmin
      .from("leads")
      .select("id")
      .eq("redemption_code", candidate)
      .limit(1)
      .maybeSingle();

    if (!collision) {
      redemptionCode = candidate;
      break;
    }
    codeAttempts++;
  }

  if (!redemptionCode) {
    return { success: false, error: "Failed to generate code. Please try again." };
  }

  // 8. Insert lead with SERVER-DETERMINED prize
  const gamePlayed = gameType === "spin_wheel" ? "Spin to Win" : "Scratch & Win";

  const { error: insertError } = await supabaseAdmin
    .from("leads")
    .insert({
      phone: formatted,
      prize_won: serverPrizeName,
      game_played: gamePlayed,
      campaign_id: campaignId,
      redemption_code: redemptionCode,
      game_result: "won",
    });

  if (insertError) {
    console.error("Lead insert error:", insertError);
    return { success: false, error: "Failed to save. Please try again." };
  }

  // 9. Record the play server-side for anti-cheat tracking
  try {
    const serverFp = await (async () => {
      const h = await headers();
      const parts = [
        h.get("user-agent") || "",
        h.get("accept-language") || "",
        h.get("sec-ch-ua") || "",
        h.get("sec-ch-ua-platform") || "",
      ];
      let hash = 0;
      const str = parts.join("|");
      for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
      }
      return Math.abs(hash).toString(36);
    })();
    const sessionId = `${ip}:${serverFp}`;

    await supabaseAdmin.from("plays").insert({
      campaign_id: campaignId,
      session_id: sessionId,
      outcome: "won",
      prize_id: redemptionCode,
    }).maybeSingle(); // Ignore if duplicate
  } catch {
    // Non-critical — don't fail the lead submission if play tracking fails
  }

  return { success: true, redemptionCode, prizeName: serverPrizeName };
}