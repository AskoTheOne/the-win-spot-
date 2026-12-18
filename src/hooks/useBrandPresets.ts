import { useState, useEffect } from "react";
import { BrandPresetsService } from "@/services/brand-presets.service";
import type { BrandPreset } from "@/types";

/**
 * Custom hook for managing brand presets
 */
export function useBrandPresets() {
  const [brandPresets, setBrandPresets] = useState<BrandPreset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchBrandPresets = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await BrandPresetsService.getAll();
      setBrandPresets(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to fetch brand presets"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBrandPresets();
  }, []);

  return {
    brandPresets,
    isLoading,
    error,
    refetch: fetchBrandPresets,
  };
}
