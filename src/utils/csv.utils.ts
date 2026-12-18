import type { Lead } from "@/types";
import { CSV_HEADERS } from "@/constants";
import { formatDate } from "./date.utils";

/**
 * Escape a single CSV cell value to prevent:
 * 1. Broken columns from commas/quotes/newlines in values
 * 2. Formula injection when opened in Excel (values starting with =, +, -, @)
 */
function escapeCSVCell(value: string): string {
  // Prefix formula-triggering characters with a single quote
  // Excel treats a leading ' as a text indicator and won't execute formulas
  if (/^[=+\-@\t\r]/.test(value)) {
    value = "'" + value;
  }

  // If the value contains commas, quotes, or newlines, wrap in double quotes
  // and escape any internal double quotes by doubling them
  if (/[",\n\r]/.test(value)) {
    return '"' + value.replace(/"/g, '""') + '"';
  }

  return value;
}

/**
 * Export leads to CSV format
 * All cell values are escaped to prevent CSV injection and column breakage
 */
export function exportLeadsToCSV(leads: Lead[]): string {
  const headers = CSV_HEADERS.LEADS;
  const rows = leads.map((lead) => [
    escapeCSVCell(lead.phone || ""),
    escapeCSVCell(lead.prize_won || ""),
    escapeCSVCell(lead.game_played || ""),
    escapeCSVCell(formatDate(lead.created_at)),
  ]);

  return [
    headers.map(escapeCSVCell).join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");
}

/**
 * Download CSV file
 */
export function downloadCSV(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}