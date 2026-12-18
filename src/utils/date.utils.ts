import { DATE_FORMATS } from "@/constants";

/**
 * Format a date string to a relative time string
 * @example "2 hours ago", "Just now"
 */
export function getRelativeTime(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
}

/**
 * Format a date string to a locale date string
 */
export function formatDate(
  dateString: string,
  options: Intl.DateTimeFormatOptions = DATE_FORMATS.FULL
): string {
  return new Date(dateString).toLocaleDateString(DATE_FORMATS.SHORT, options);
}

/**
 * Format a date string with time
 */
export function formatDateWithTime(dateString: string): string {
  return formatDate(dateString, DATE_FORMATS.WITH_TIME);
}
