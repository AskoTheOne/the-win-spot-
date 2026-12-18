import type { Branding, BrandPreset } from "@/types";
import { DEFAULT_COLORS } from "@/constants";

/**
 * Parse branding from campaign data
 * Handles JSON strings and objects
 */
export function parseBranding(
  brandingOverride?: Branding | string,
  brandPreset?: BrandPreset
): Branding {
  // 1. Start with defaults
  let base: Branding = {
    logo_url: null,
    primary_color: DEFAULT_COLORS.PRIMARY,
    secondary_color: DEFAULT_COLORS.SECONDARY,
    accent_color: null,
  };

  // 2. If brand preset exists, use it as the base
  if (brandPreset) {
    base = {
      logo_url: brandPreset.logo_url,
      primary_color: brandPreset.primary_color,
      secondary_color: brandPreset.secondary_color,
      accent_color: brandPreset.accent_color,
    };
  }

  // 3. If branding override exists, merge it ON TOP of the base
  //    This allows preset colors/logo to be preserved while adding
  //    override-specific fields like background_url or segment_count
  if (brandingOverride) {
    const override = typeof brandingOverride === "string"
      ? JSON.parse(brandingOverride)
      : brandingOverride;

    return {
      logo_url: override.logo_url ?? base.logo_url,
      primary_color: override.primary_color || base.primary_color,
      secondary_color: override.secondary_color ?? base.secondary_color,
      accent_color: override.accent_color ?? base.accent_color,
      background_url: override.background_url || override.background_image || null,
    };
  }

  // 4. Return base (preset or defaults)
  return base;
}

/**
 * Parse social requirements from campaign data
 */
export function parseSocialRequirements(
  socialRequirements?: any
): { instagram_url?: string; google_maps_url?: string } | null {
  if (!socialRequirements) return null;

  return typeof socialRequirements === "string"
    ? JSON.parse(socialRequirements)
    : socialRequirements;
}
