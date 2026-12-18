import type { Prize } from "@/types";

/**
 * Calculate total weight of prizes (legacy support)
 */
export function calculateTotalWeight(prizes: Prize[]): number {
  return prizes.reduce((sum, prize) => sum + (prize.weight || 0), 0);
}

/**
 * Calculate probability percentage for a prize based on weight (legacy support)
 */
export function calculateProbability(weight: number, totalWeight: number): string {
  if (totalWeight === 0) return "0.0";
  return ((weight / totalWeight) * 100).toFixed(1);
}

/**
 * Calculate total percentage of non-buffer prizes
 */
export function calculateTotalPercentage(prizes: Prize[]): number {
  return prizes
    .filter((prize) => !prize.isBuffer && !prize.isNoWin)
    .reduce((sum, prize) => sum + (prize.percentage || 0), 0);
}

/**
 * Calculate the buffer percentage (what remains to reach 100%)
 */
export function calculateBufferPercentage(prizes: Prize[]): number {
  const total = calculateTotalPercentage(prizes);
  return Math.max(0, 100 - total);
}

/**
 * Find the buffer prize in the list
 */
export function getBufferPrize(prizes: Prize[]): Prize | null {
  return prizes.find((prize) => prize.isBuffer || prize.isNoWin) || null;
}

/**
 * Validate that non-buffer prizes don't exceed 100%
 */
export function validatePercentages(prizes: Prize[]): { valid: boolean; total: number; message?: string } {
  const total = calculateTotalPercentage(prizes);

  if (total > 100) {
    return {
      valid: false,
      total,
      message: `Total allocation (${total.toFixed(1)}%) exceeds 100%`,
    };
  }

  if (total < 0) {
    return {
      valid: false,
      total,
      message: "Percentages cannot be negative",
    };
  }

  return { valid: true, total };
}

/**
 * Convert weights to chances (percentages) for backward compatibility
 * Now also handles percentage-based prizes
 */
export function convertWeightsToChances(prizes: Prize[]): Prize[] {
  // If prizes use percentage field, use that directly for chance
  const usesPercentages = prizes.some((p) => p.percentage !== undefined);

  if (usesPercentages) {
    return prizes.map((prize) => {
      const isBuffer = prize.isBuffer || prize.isNoWin;
      const chance = isBuffer
        ? calculateBufferPercentage(prizes)
        : (prize.percentage || 0);

      return {
        ...prize,
        chance,
      };
    });
  }

  // Legacy: convert weights to chances
  const totalWeight = calculateTotalWeight(prizes);
  return prizes.map((prize) => ({
    ...prize,
    chance: parseFloat(calculateProbability(prize.weight || 0, totalWeight)),
  }));
}
