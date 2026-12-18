// src/types/index.ts
// =============================================
// Types corrected to match actual Supabase DDL
// All IDs are UUID (string) in the database
// =============================================

// Campaign Types
export interface Campaign {
  id: string; // uuid in DB
  name: string;
  game_type: "spin_wheel" | "scratch";
  status: "active" | "paused" | "draft";
  prizes: Prize[] | string; // JSONB — can be JSON string or parsed array
  branding_override?: Branding | string; // JSONB
  brand_preset_id?: number; // bigint in DB (brand_presets.id is IDENTITY bigint)
  brand_preset?: BrandPreset; // Joined relation
  social_requirements?: SocialRequirements | string; // JSONB
  views_count?: number;
  user_id?: string; // uuid
  created_at: string;
}

// Prize Types (as stored in campaigns.prizes JSONB)
export interface Prize {
  id: number;
  name: string;
  weight?: number; // Legacy field for backward compatibility
  percentage?: number; // 0-100
  chance?: number; // Calculated field for game engines
  isNoWin?: boolean; // Legacy field
  isBuffer?: boolean; // Marks auto-balancing buffer prize
}

// Branding Types
export interface Branding {
  logo_url: string | null;
  primary_color: string;
  secondary_color: string | null;
  accent_color: string | null;
  background_url?: string | null;
}

// Brand Preset (from brand_presets table)
export interface BrandPreset {
  id: number; // bigint IDENTITY
  user_id?: string; // uuid
  name: string;
  logo_url: string | null;
  primary_color: string;
  secondary_color: string | null;
  accent_color: string | null;
  created_at?: string;
  updated_at?: string;
}

// Social Requirements (stored as JSONB in campaigns)
export interface SocialRequirements {
  instagram_url?: string;
  google_maps_url?: string;
  tiktok_url?: string;
}

// Lead Types
export interface Lead {
  id: string; // uuid in DB
  phone: string;
  phone_number?: string; // Legacy column — prefer `phone`
  prize_won: string | null;
  game_played: string | null;
  game_result?: string | null; // "won" | "lost"
  campaign_id?: string; // uuid
  campaign_name?: string; // Not in DB — joined/derived
  redemption_code?: string | null;
  is_redeemed?: boolean;
  redeemed_at?: string | null;
  email?: string | null;
  created_at: string;
}

// Dashboard Metrics Types
export interface Metrics {
  totalLeads: number;
  activeCampaigns: number;
  totalViews: number;
  conversionRate: number;
}

export interface ChartDataPoint {
  date: string;
  leads: number;
}

export interface RecentActivity {
  id: string; // uuid
  phone: string;
  prize_won: string;
  created_at: string;
}

// Game Engine Props
export interface GameEngineProps {
  campaignId: string; // uuid
  campaignName: string;
  gameType: string;
  prizes: Prize[];
  branding: Branding;
  socialRequirements?: SocialRequirements | null;
  hideBranding?: boolean; // true when campaign owner's plan supports branding removal
  campaignStatus?: "active" | "paused" | "inactive" | "not_found";
}

// Profile Types
export interface Profile {
  id: string; // uuid
  business_name?: string | null;
  phone?: string | null;
  plan_type?: string;
  subscription_status?: string;
  current_period_end?: string | null;
  campaign_limit?: number;
  flyer_credits?: number;
  role?: string;
  created_at?: string;
}

// Flyer Request Types
export interface FlyerRequest {
  id?: string; // uuid in DB
  user_id: string; // uuid
  campaign_id: string; // uuid — FK to campaigns
  campaign_name?: string | null;
  logo_url?: string | null;
  business_domain?: string | null;
  description?: string | null;
  final_design_url?: string | null;
  status: "pending" | "working_on" | "completed" | "rejected" | "cancelled";
  created_at?: string;
}

// Play Types (from plays table — for analytics)
export interface Play {
  id: string; // uuid
  campaign_id: string; // uuid
  session_id?: string | null;
  outcome?: string | null;
  prize_id?: string | null;
  created_at: string;
}

// Payment Types (from payments table — for future use)
export interface Payment {
  id: string; // uuid
  user_id: string; // uuid
  amount: number;
  currency: string;
  status: string;
  payment_method?: string | null;
  provider_transaction_id?: string | null;
  created_at: string;
}

// Plan Types (from plans table — for future use)
export interface Plan {
  id: string; // uuid
  name: string;
  price: number;
  interval: string;
  campaign_limit: number;
  features?: Record<string, any> | null;
  created_at: string;
}