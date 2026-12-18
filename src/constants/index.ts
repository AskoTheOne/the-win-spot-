// Application Constants
export const APP_NAME = "TheWinSpot";

// Game Types
export const GAME_TYPES = {
  SPIN_WHEEL: "spin_wheel",
  SCRATCH: "scratch",
} as const;

// Campaign Status
export const CAMPAIGN_STATUS = {
  ACTIVE: "active",
  PAUSED: "paused",
  DRAFT: "draft",
} as const;

// Default Colors
export const DEFAULT_COLORS = {
  PRIMARY: "#8B5CF6",
  SECONDARY: "#3B82F6",
  ACCENT: "#EC4899",
} as const;

// File Upload Limits
export const FILE_LIMITS = {
  LOGO_MAX_SIZE: 2 * 1024 * 1024, // 2MB
  BACKGROUND_MAX_SIZE: 5 * 1024 * 1024, // 5MB
} as const;

// Chart Configuration
export const CHART_CONFIG = {
  DAYS_TO_SHOW: 30,
} as const;

// Date Formatting
export const DATE_FORMATS = {
  SHORT: "en-US",
  FULL: {
    month: "short",
    day: "numeric",
    year: "numeric",
  },
  WITH_TIME: {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  },
} as const;

// Storage Buckets
export const STORAGE_BUCKETS = {
  LOGOS: "logos",
} as const;

// CSV Export Headers
export const CSV_HEADERS = {
  LEADS: ["Phone", "Prize Won", "Game Played", "Date"],
} as const;
