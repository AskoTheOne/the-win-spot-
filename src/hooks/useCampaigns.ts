import { useState, useEffect } from "react";
import { CampaignService } from "@/services/campaigns.service";
import type { Campaign } from "@/types";

/**
 * Custom hook for managing campaigns
 */
export function useCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchCampaigns = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await CampaignService.getAll();
      setCampaigns(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to fetch campaigns"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  return {
    campaigns,
    isLoading,
    error,
    refetch: fetchCampaigns,
  };
}
