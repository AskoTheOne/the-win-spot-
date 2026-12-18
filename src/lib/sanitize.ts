// src/lib/sanitize.ts
// Input sanitization for user-provided content

/**
 * Strip HTML tags and dangerous characters from text input.
 * Use for campaign names, prize names, business names, etc.
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")       // Strip HTML tags
    .replace(/[<>"'`]/g, "")       // Remove dangerous chars
    .trim();
}

/**
 * Validate and sanitize a campaign name
 */
export function sanitizeCampaignName(name: string): {
  valid: boolean;
  sanitized: string;
  error?: string;
} {
  const sanitized = sanitizeText(name);

  if (!sanitized || sanitized.length < 2) {
    return { valid: false, sanitized, error: "Campaign name must be at least 2 characters" };
  }

  if (sanitized.length > 100) {
    return { valid: false, sanitized, error: "Campaign name must be under 100 characters" };
  }

  return { valid: true, sanitized };
}

/**
 * Sanitize a prize name
 */
export function sanitizePrizeName(name: string): string {
  const sanitized = sanitizeText(name);
  return sanitized.slice(0, 200); // Max 200 chars
}