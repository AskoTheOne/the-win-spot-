import { useState, useEffect, useMemo, useCallback } from "react";
import { LeadsService } from "@/services/leads.service";
import type { Lead } from "@/types";

const PAGE_SIZE = 50;

/**
 * Custom hook for managing leads with pagination
 */
export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [gameFilter, setGameFilter] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchLeads = async (pageNum: number = 1, append: boolean = false) => {
    try {
      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      const { data, total: totalCount } = await LeadsService.getAllPaginated(pageNum, PAGE_SIZE);

      if (append) {
        setLeads(prev => [...prev, ...data]);
      } else {
        setLeads(data);
      }
      setTotal(totalCount);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to fetch leads"));
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchLeads(1);
  }, []);

  const loadMore = useCallback(() => {
    if (!isLoadingMore && leads.length < total) {
      fetchLeads(page + 1, true);
    }
  }, [page, isLoadingMore, leads.length, total]);

  const hasMore = leads.length < total;

  // Get unique games for filter
  const uniqueGames = useMemo(() => {
    const games = new Set(leads.map((lead) => lead.game_played).filter(Boolean));
    return Array.from(games);
  }, [leads]);

  // Filtered leads (client-side filter on loaded data)
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch = lead.phone?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGame = !gameFilter || lead.game_played === gameFilter;
      return matchesSearch && matchesGame;
    });
  }, [leads, searchQuery, gameFilter]);

  return {
    leads,
    filteredLeads,
    isLoading,
    isLoadingMore,
    error,
    searchQuery,
    setSearchQuery,
    gameFilter,
    setGameFilter,
    uniqueGames,
    refetch: () => fetchLeads(1),
    loadMore,
    hasMore,
    total,
  };
}